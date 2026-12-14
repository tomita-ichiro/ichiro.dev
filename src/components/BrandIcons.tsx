interface IconProps {
  className?: string;
}

/** Solid filled GitHub octocat mark (matches bold white social icon style) */
export function GitHubSolidIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

/** Solid filled LinkedIn rounded-square mark (matches bold white social icon style) */
export function LinkedInSolidIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19A1.38 1.38 0 1 0 7.15 6.43A1.38 1.38 0 1 0 7.15 9.19M18.04 17.34V13.4C18.04 11.3 16.92 10.32 15.42 10.32C14.21 10.32 13.67 10.99 13.37 11.46V10.17H11C11.03 10.84 11 17.34 11 17.34H13.37V13.33C13.37 13.12 13.39 12.9 13.45 12.75C13.62 12.32 14.01 11.88 14.66 11.88C15.51 11.88 15.85 12.53 15.85 13.48V17.34H18.04Z" />
    </svg>
  );
}

/** Solid filled Mail mark */
export function MailSolidIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 4h16a2 2 0 0 1 2 2v1.2l-10 6.25L2 7.2V6a2 2 0 0 1 2-2Zm18 5.56V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.56l9.47 5.92a1 1 0 0 0 1.06 0L22 9.56Z" />
    </svg>
  );
}
