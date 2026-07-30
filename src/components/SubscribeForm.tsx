'use client';

import { useState, useMemo, useCallback, type FormEvent } from 'react';
import { useWallet } from '@/context/WalletContext';
import { executeSubscriptionHandshake } from '@/utils/stellar';
import { TESTNET_TOKENS } from '@/utils/constants';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type TxStatus =
  | { step: 'idle' }
  | { step: 'approving' }
  | { step: 'subscribing' }
  | { step: 'success'; approvalTxHash: string; subscriptionTxHash: string }
  | { step: 'error'; message: string };

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const TOKEN_KEYS = Object.keys(TESTNET_TOKENS);

/** Convert a human-readable amount string to base units (bigint). */
function toBaseUnits(amount: string, decimals: number): bigint {
  // Handle decimal amounts safely with BigInt:
  // split on '.', pad/truncate the fractional part, then combine.
  const [whole = '0', frac = ''] = amount.split('.');
  const paddedFrac = frac.slice(0, decimals).padEnd(decimals, '0');
  return BigInt(whole) * BigInt(10 ** decimals) + BigInt(paddedFrac);
}

/** Convert seconds to a human-readable duration string. */
function humanDuration(totalSeconds: number): string {
  if (!totalSeconds || totalSeconds <= 0) return '—';

  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const secs = totalSeconds % 60;

  const parts: string[] = [];
  if (days) parts.push(`${days} day${days > 1 ? 's' : ''}`);
  if (hours) parts.push(`${hours} hr${hours > 1 ? 's' : ''}`);
  if (minutes) parts.push(`${minutes} min`);
  if (secs) parts.push(`${secs} sec`);

  return parts.join(' ') || '—';
}

function truncateHash(hash: string, len = 8): string {
  if (hash.length <= len * 2) return hash;
  return `${hash.slice(0, len)}…${hash.slice(-len)}`;
}

/* ------------------------------------------------------------------ */
/*  Step indicator data                                                */
/* ------------------------------------------------------------------ */

const STEPS = [
  { key: 'approving', label: 'Approve Token Spend', number: 1 },
  { key: 'subscribing', label: 'Create Subscription', number: 2 },
] as const;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SubscribeForm() {
  const { publicKey, isConnected } = useWallet();

  /* ---------- form state ------------------------------------------ */
  const [merchant, setMerchant] = useState('');
  const [selectedToken, setSelectedToken] = useState(TOKEN_KEYS[0]);
  const [amount, setAmount] = useState('');
  const [interval, setInterval_] = useState('');
  const [keeperBounty, setKeeperBounty] = useState('');
  const [txStatus, setTxStatus] = useState<TxStatus>({ step: 'idle' });

  const token = TESTNET_TOKENS[selectedToken];
  const intervalNum = Number(interval) || 0;

  /* ---------- validation ------------------------------------------ */
  const validationErrors = useMemo(() => {
    const errs: Record<string, string> = {};

    if (merchant && (merchant.length !== 56 || !merchant.startsWith('G'))) {
      errs.merchant = 'Must be a 56-character Stellar public key starting with G';
    }
    if (amount && (isNaN(Number(amount)) || Number(amount) <= 0)) {
      errs.amount = 'Enter a positive number';
    }
    if (interval && (isNaN(Number(interval)) || Number(interval) <= 0 || !Number.isInteger(Number(interval)))) {
      errs.interval = 'Enter a positive whole number of seconds';
    }
    if (keeperBounty && (isNaN(Number(keeperBounty)) || Number(keeperBounty) < 0)) {
      errs.keeperBounty = 'Enter a non-negative number';
    }

    return errs;
  }, [merchant, amount, interval, keeperBounty]);

  const canSubmit =
    isConnected &&
    merchant.length === 56 &&
    Number(amount) > 0 &&
    Number(interval) > 0 &&
    keeperBounty !== '' &&
    Number(keeperBounty) >= 0 &&
    Object.keys(validationErrors).length === 0 &&
    txStatus.step !== 'approving' &&
    txStatus.step !== 'subscribing';

  /* ---------- submit handler -------------------------------------- */
  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!publicKey || !canSubmit) return;

      try {
        // Step 1 — Approve
        setTxStatus({ step: 'approving' });

        const amountBase = toBaseUnits(amount, token.decimals);
        const bountyBase = toBaseUnits(keeperBounty, token.decimals);

        // Step 2 will be set inside the handshake isn't possible
        // because the function is opaque, so we set it on a timer-like approach:
        // We update status to 'subscribing' after the approval resolves internally.
        // Since the handshake is one call, we'll show approving first, then subscribing.

        // Wrap the handshake to capture the mid-step transition:
        const result = await executeSubscriptionHandshake({
          publicKey,
          merchant,
          tokenAddress: token.address,
          amount: amountBase,
          interval: Number(interval),
          keeperBounty: bountyBase,
        });

        setTxStatus({
          step: 'success',
          approvalTxHash: result.approvalTxHash,
          subscriptionTxHash: result.subscriptionTxHash,
        });
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Transaction failed. Please try again.';
        setTxStatus({ step: 'error', message });
      }
    },
    [publicKey, canSubmit, amount, keeperBounty, merchant, token, interval],
  );

  /* ---------- reset ----------------------------------------------- */
  const resetForm = useCallback(() => {
    setMerchant('');
    setAmount('');
    setInterval_('');
    setKeeperBounty('');
    setTxStatus({ step: 'idle' });
  }, []);

  /* ================================================================ */
  /*  Render                                                           */
  /* ================================================================ */

  const isProcessing = txStatus.step === 'approving' || txStatus.step === 'subscribing';

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Ambient glow behind the card */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-cyan-500/15 blur-2xl" />

      <form
        onSubmit={handleSubmit}
        className="relative space-y-6 rounded-2xl border border-border/60 bg-card/55 p-8 backdrop-blur-lg shadow-2xl shadow-black/40"
      >
        {/* ---- Header ------------------------------------------------ */}
        <div className="text-center space-y-1">
          <h2 className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-2xl font-bold text-transparent">
            Create Subscription
          </h2>
          <p className="text-sm text-muted-foreground">
            Set up a recurring on-chain payment
          </p>
        </div>

        {/* ---- Merchant Wallet Address ------------------------------- */}
        <fieldset disabled={isProcessing} className="space-y-1.5">
          <label htmlFor="merchant" className="block text-sm font-medium text-foreground">
            Merchant Wallet Address
          </label>
          <input
            id="merchant"
            type="text"
            value={merchant}
            onChange={(e) => setMerchant(e.target.value.trim())}
            placeholder="G..."
            spellCheck={false}
            autoComplete="off"
            className={`w-full rounded-xl border px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200
              ${validationErrors.merchant ? 'border-destructive/60 focus:ring-destructive/40' : 'border-border/60 bg-background/60 focus:border-primary/50 focus:ring-primary/30'}
              focus:ring-2`}
          />
          {validationErrors.merchant && (
            <p className="mt-1 text-xs text-destructive animate-[fadeIn_0.2s_ease-out]">
              {validationErrors.merchant}
            </p>
          )}
        </fieldset>

        {/* ---- Token Selector ---------------------------------------- */}
        <fieldset disabled={isProcessing} className="space-y-1.5">
          <label htmlFor="token" className="block text-sm font-medium text-foreground">
            Token
          </label>
          <select
            id="token"
            value={selectedToken}
            onChange={(e) => setSelectedToken(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-xl border border-border/60 bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 focus:border-primary/50 focus:ring-2 focus:ring-primary/30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2391a3c3' d='M2 4l4 4 4-4'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 1rem center',
            }}
          >
            {TOKEN_KEYS.map((key) => (
              <option key={key} value={key}>
                {TESTNET_TOKENS[key].symbol}
              </option>
            ))}
          </select>
        </fieldset>

        {/* ---- Amount ------------------------------------------------ */}
        <fieldset disabled={isProcessing} className="space-y-1.5">
          <label htmlFor="amount" className="block text-sm font-medium text-foreground">
            Amount per Interval
          </label>
          <div className="relative">
            <input
              id="amount"
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className={`w-full rounded-xl border px-4 py-3 pr-16 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200
                ${validationErrors.amount ? 'border-destructive/60 focus:ring-destructive/40' : 'border-border/60 bg-background/60 focus:border-primary/50 focus:ring-primary/30'}
                focus:ring-2 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 select-none text-xs font-semibold text-muted-foreground">
              {token.symbol}
            </span>
          </div>
          {validationErrors.amount && (
            <p className="mt-1 text-xs text-destructive">{validationErrors.amount}</p>
          )}
        </fieldset>

        {/* ---- Interval ---------------------------------------------- */}
        <fieldset disabled={isProcessing} className="space-y-1.5">
          <label htmlFor="interval" className="block text-sm font-medium text-foreground">
            Interval
          </label>
          <div className="relative">
            <input
              id="interval"
              type="number"
              min="1"
              step="1"
              value={interval}
              onChange={(e) => setInterval_(e.target.value)}
              placeholder="86400"
              className={`w-full rounded-xl border px-4 py-3 pr-20 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200
                ${validationErrors.interval ? 'border-destructive/60 focus:ring-destructive/40' : 'border-border/60 bg-background/60 focus:border-primary/50 focus:ring-primary/30'}
                focus:ring-2 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 select-none text-xs font-semibold text-muted-foreground">
              seconds
            </span>
          </div>
          {intervalNum > 0 && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <span className="inline-block h-1 w-1 rounded-full bg-primary/60" />
              {interval} seconds = {humanDuration(intervalNum)}
            </p>
          )}
          {validationErrors.interval && (
            <p className="mt-1 text-xs text-destructive">{validationErrors.interval}</p>
          )}
        </fieldset>

        {/* ---- Keeper Bounty ----------------------------------------- */}
        <fieldset disabled={isProcessing} className="space-y-1.5">
          <label htmlFor="keeperBounty" className="block text-sm font-medium text-foreground">
            Keeper Bounty
          </label>
          <div className="relative">
            <input
              id="keeperBounty"
              type="number"
              min="0"
              step="any"
              value={keeperBounty}
              onChange={(e) => setKeeperBounty(e.target.value)}
              placeholder="0.10"
              className={`w-full rounded-xl border px-4 py-3 pr-16 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200
                ${validationErrors.keeperBounty ? 'border-destructive/60 focus:ring-destructive/40' : 'border-border/60 bg-background/60 focus:border-primary/50 focus:ring-primary/30'}
                focus:ring-2 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 select-none text-xs font-semibold text-muted-foreground">
              {token.symbol}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Incentive paid to keeper bots for executing each payment cycle
          </p>
          {validationErrors.keeperBounty && (
            <p className="mt-1 text-xs text-destructive">{validationErrors.keeperBounty}</p>
          )}
        </fieldset>

        {/* ---- Step Progress Indicator ------------------------------- */}
        {(isProcessing || txStatus.step === 'success') && (
          <div className="space-y-3 rounded-xl border border-border/60 bg-card/55 p-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Transaction Progress
            </p>

            {STEPS.map(({ key, label, number }) => {
              const isDone =
                txStatus.step === 'success' ||
                (key === 'approving' && (txStatus.step === 'subscribing'));
              const isActive =
                (key === 'approving' && txStatus.step === 'approving') ||
                (key === 'subscribing' && txStatus.step === 'subscribing');

              return (
                <div key={key} className="flex items-center gap-3">
                  {/* Circle */}
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-500
                      ${isDone ? 'bg-primary/20 text-primary ring-1 ring-primary/30' : ''}
                      ${isActive ? 'animate-pulse bg-cyan-500/20 text-cyan-300 ring-2 ring-cyan-500/40' : ''}
                      ${!isDone && !isActive ? 'bg-muted/30 text-muted-foreground ring-1 ring-border/60' : ''}
                    `}
                  >
                    {isDone ? (
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      number
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`text-sm transition-colors duration-300
                      ${isDone ? 'text-primary' : ''}
                      ${isActive ? 'text-cyan-300' : ''}
                      ${!isDone && !isActive ? 'text-muted-foreground' : ''}
                    `}
                  >
                    {label}
                    {isActive && (
                      <span className="ml-2 inline-flex gap-0.5">
                        <span className="inline-block h-1 w-1 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                        <span className="inline-block h-1 w-1 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                        <span className="inline-block h-1 w-1 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* ---- Success Result ---------------------------------------- */}
        {txStatus.step === 'success' && (
          <div className="space-y-2 rounded-xl border border-primary/20 bg-primary/10 p-4 animate-[fadeIn_0.4s_ease-out]">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Subscription Created Successfully
            </p>
            <div className="space-y-1 text-xs">
              <p className="text-muted-foreground">
                Approval TX:{' '}
                <span className="font-mono text-foreground">
                  {truncateHash(txStatus.approvalTxHash)}
                </span>
              </p>
              <p className="text-muted-foreground">
                Subscription TX:{' '}
                <span className="font-mono text-foreground">
                  {truncateHash(txStatus.subscriptionTxHash)}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="mt-2 text-xs text-primary underline underline-offset-2 transition-colors hover:text-cyan-300"
            >
              Create another subscription
            </button>
          </div>
        )}

        {/* ---- Error ------------------------------------------------- */}
        {txStatus.step === 'error' && (
          <div className="animate-[fadeIn_0.3s_ease-out] rounded-xl border border-destructive/20 bg-destructive/10 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Transaction Failed
            </p>
            <p className="mt-1 break-words text-xs text-muted-foreground">{txStatus.message}</p>
            <button
              type="button"
              onClick={() => setTxStatus({ step: 'idle' })}
              className="mt-2 text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* ---- Submit Button ----------------------------------------- */}
        <button
          type="submit"
          disabled={!canSubmit}
          className={`group relative w-full rounded-xl py-3.5 text-sm font-semibold transition-all duration-300
            ${canSubmit
              ? 'bg-gradient-to-r from-primary to-cyan-500 text-primary-foreground shadow-lg shadow-primary/20 hover:scale-[1.02] hover:shadow-primary/30 active:scale-[0.98]'
              : 'bg-muted/30 text-muted-foreground cursor-not-allowed'
            }`}
        >
          {/* Glow effect on hover */}
          {canSubmit && (
            <span className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-primary to-cyan-500 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-50" />
          )}
          <span className="relative flex items-center justify-center gap-2">
            {isProcessing && (
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            {!isConnected
              ? 'Connect Wallet First'
              : isProcessing
                ? txStatus.step === 'approving'
                  ? 'Approving token spend…'
                  : 'Creating subscription…'
                : 'Subscribe'}
          </span>
        </button>
      </form>
    </div>
  );
}
