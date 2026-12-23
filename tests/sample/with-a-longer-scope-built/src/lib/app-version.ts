// Only the version is imported, so the rest of package.json stays out of the bundle.
import { version } from '../../package.json';

/** The app's version, taken from package.json when the app is built. */
export const appVersion: string = version;
