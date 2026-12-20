import { computed, onBeforeUnmount, onMounted, ref, type Ref } from 'vue';

/**
 * Pause looping landing animations when their section is off screen or the tab is hidden.
 * Each component owns its own instance. Nothing is shared between sections.
 */
export function useLandingPause(target: Ref<HTMLElement | null>) {
  const tabHidden = ref(false);
  const onScreen = ref(true);
  let observer: IntersectionObserver | null = null;

  function onVisibility() {
    tabHidden.value = document.hidden;
  }

  onMounted(() => {
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    if ('IntersectionObserver' in window && target.value) {
      observer = new IntersectionObserver((entries) => {
        onScreen.value = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      observer.observe(target.value);
    }
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
  });

  return computed(() => tabHidden.value || !onScreen.value);
}
