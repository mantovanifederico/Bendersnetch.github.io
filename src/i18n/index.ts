import { init, register } from 'svelte-i18n';
import { browser } from '$app/environment';

register('en', () => import('./en.json'));
register('fr', () => import('./fr.json'));

init({
    fallbackLocale: 'en',
    initialLocale: browser ? window.navigator.language : 'en',
});
