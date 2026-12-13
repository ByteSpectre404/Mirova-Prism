import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { FinishId, ModelId, StorageOption } from './content/brand';
import { DEFAULT_CONFIG } from './content/pricing';
import { usePointerTilt } from './hooks/usePointerTilt';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useWebGLSupport } from './hooks/useWebGLSupport';
import { getNormalizedStorage, isStorageValidForModel, type DeviceConfiguration } from './lib/pricing';
import { IntroBeam } from './components/IntroBeam/IntroBeam';
import { Navbar } from './components/Navbar/Navbar';
import { ScrollProgress } from './components/ScrollProgress/ScrollProgress';
import { FloatingPill } from './components/FloatingPill/FloatingPill';
import { Hero } from './sections/Hero/Hero';
import { Finish } from './sections/Finish/Finish';
import { Lens } from './sections/Lens/Lens';
import { Display } from './sections/Display/Display';
import { Power } from './sections/Power/Power';
import { Configurator } from './sections/Configurator/Configurator';
import { Compare } from './sections/Compare/Compare';
import { Specs } from './sections/Specs/Specs';
import { Reserve } from './sections/Reserve/Reserve';
import { Faq } from './sections/Faq/Faq';
import { NotFound } from './sections/NotFound/NotFound';

gsap.registerPlugin(ScrollTrigger);

const CONFIG_STORAGE_KEY = 'mirova_prism_config';

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

function loadInitialConfig(): DeviceConfiguration {
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<DeviceConfiguration>;
    const model: ModelId = parsed.model === 'prism-1-max' ? 'prism-1-max' : 'prism-1';
    const finish: FinishId =
      parsed.finish === 'slate' || parsed.finish === 'frost' ? parsed.finish : 'spectrum';
    const storage: StorageOption =
      parsed.storage && isStorageValidForModel(model, parsed.storage)
        ? parsed.storage
        : getNormalizedStorage(model, DEFAULT_CONFIG.storage);
    return { model, finish, storage };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function App() {
  const reducedMotion = useReducedMotion();
  const webglEnabled = useWebGLSupport(reducedMotion);
  const activeTilt = usePointerTilt(reducedMotion);

  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    return !isHomePath(window.location.pathname);
  });

  const [config, setConfig] = useState<DeviceConfiguration>(loadInitialConfig);
  const [highlightedSpecId, setHighlightedSpecId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // storage unavailable
    }
  }, [config]);

  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (reducedMotion || isNotFound) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion, isNotFound]);

  const handleChangeModel = (model: ModelId) => {
    setConfig((prev) => ({
      ...prev,
      model,
      storage: getNormalizedStorage(model, prev.storage),
    }));
  };

  const handleChangeFinish = (finish: FinishId) => {
    setConfig((prev) => ({ ...prev, finish }));
  };

  const handleChangeStorage = (storage: StorageOption) => {
    setConfig((prev) => ({ ...prev, storage }));
  };

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
    window.scrollTo({ top: 0 });
  };

  const navigateNotFound = () => {
    window.history.pushState({}, '', '/404');
    setIsNotFound(true);
    window.scrollTo({ top: 0 });
  };

  if (isNotFound) {
    return (
      <>
        <Navbar onNavigate={() => navigateHome()} />
        <NotFound onBackHome={navigateHome} />
      </>
    );
  }

  return (
    <>
      <IntroBeam reducedMotion={reducedMotion} />
      <ScrollProgress />
      <Navbar />
      <FloatingPill config={config} />

      <main id="main-content">
        <Hero
          model={config.model}
          finish={config.finish}
          tilt={activeTilt}
          webglEnabled={webglEnabled}
          onChangeFinish={handleChangeFinish}
        />

        <Finish
          model={config.model}
          finish={config.finish}
          tilt={activeTilt}
          webglEnabled={webglEnabled}
          reducedMotion={reducedMotion}
          onJumpToSpec={(specId) => setHighlightedSpecId(specId)}
        />

        <Lens />

        <Display />

        <Power />

        <Configurator
          config={config}
          onChangeModel={handleChangeModel}
          onChangeFinish={handleChangeFinish}
          onChangeStorage={handleChangeStorage}
          tilt={activeTilt}
          webglEnabled={webglEnabled}
        />

        <Compare />

        <Specs highlightedSpecId={highlightedSpecId} />

        <Reserve
          config={config}
          onChangeModel={handleChangeModel}
          onChangeFinish={handleChangeFinish}
          onChangeStorage={handleChangeStorage}
        />

        <Faq onNavigateNotFound={navigateNotFound} />
      </main>
    </>
  );
}

export default App;
