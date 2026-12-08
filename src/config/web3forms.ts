/**
 * Web3Forms Configuration for NEXORA DIGITAL Contact Form
 *
 * How to configure:
 * 1. Get your free Access Key at https://web3forms.com/
 * 2. Replace "YOUR_WEB3FORMS_ACCESS_KEY" below with your real access key,
 *    OR set VITE_WEB3FORMS_ACCESS_KEY in a local `.env` file / hosting environment variables.
 */
export const WEB3FORMS_ACCESS_KEY_PLACEHOLDER = 'a540494c-4dad-4414-a70f-6193a8443be4';

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function getWeb3FormsAccessKey(): string {
  const envKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  if (envKey) {
    return envKey;
  }
  return WEB3FORMS_ACCESS_KEY_PLACEHOLDER;
}

export function isWeb3FormsConfigured(): boolean {
  const key = getWeb3FormsAccessKey();
  return Boolean(key) && key !== WEB3FORMS_ACCESS_KEY_PLACEHOLDER;
}
