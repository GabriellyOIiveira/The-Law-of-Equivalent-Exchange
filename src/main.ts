import { mount } from 'svelte';
import './assets/styles/menu.css';
import App from './App.svelte';

mount(App as any, {
  target: document.getElementById('app')!
});