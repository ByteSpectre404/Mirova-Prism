import { useId } from 'react';
import {
  FINISHES,
  MODELS,
  type FinishId,
  type ModelId,
  type StorageOption,
} from '../../content/brand';
import { CONFIGURATOR_COPY } from '../../content/copy';
import type { TiltVector } from '../../hooks/usePointerTilt';
import {
  formatLkr,
  getAvailableStorage,
  getPriceLkr,
  type DeviceConfiguration,
} from '../../lib/pricing';
import { DeviceViewport } from '../../components/DeviceViewport/DeviceViewport';
import styles from './Configurator.module.css';

interface ConfiguratorProps {
  config: DeviceConfiguration;
  onChangeModel: (model: ModelId) => void;
  onChangeFinish: (finish: FinishId) => void;
  onChangeStorage: (storage: StorageOption) => void;
  tilt: TiltVector;
  webglEnabled: boolean;
}

export function Configurator({
  config,
  onChangeModel,
  onChangeFinish,
  onChangeStorage,
  tilt,
  webglEnabled,
}: ConfiguratorProps) {
  const headingId = useId();
  const availableStorage = getAvailableStorage(config.model);
  const price = getPriceLkr(config.model, config.storage);
  const activeFinish = FINISHES.find((f) => f.id === config.finish) ?? FINISHES[0]!;
  const activeModel = MODELS[config.model];

  return (
    <section id="configurator" className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.stageCol}>
          <div className={`${styles.stageBox} squircle`}>
            <DeviceViewport
              model={config.model}
              finish={config.finish}
              tilt={tilt}
              webglEnabled={webglEnabled}
              baseRotationY={-0.26}
              baseRotationX={0.05}
              continuous={false}
              cameraZ={2.5}
              label={`${activeModel.name} in ${activeFinish.name} finish preview`}
            />
            {!webglEnabled && (
              <p className={styles.fallbackBadge}>{CONFIGURATOR_COPY.noWebglNote}</p>
            )}
          </div>
        </div>

        <div className={styles.optionsCol}>
          <h2 id={headingId} className="type-headline">
            {CONFIGURATOR_COPY.title}
          </h2>
          <p className={`${styles.subtitle} type-body`}>{CONFIGURATOR_COPY.subtitle}</p>

          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>{CONFIGURATOR_COPY.modelLabel}</legend>
              <div className={styles.optionList}>
                {(Object.keys(MODELS) as ModelId[]).map((modelId) => {
                  const item = MODELS[modelId];
                  const selected = config.model === modelId;
                  return (
                    <label
                      key={modelId}
                      className={`${styles.choiceCard} ${selected ? styles.choiceSelected : ''} squircle`}
                    >
                      <input
                        type="radio"
                        name="config-model"
                        value={modelId}
                        checked={selected}
                        onChange={() => onChangeModel(modelId)}
                        className={styles.radioInput}
                      />
                      <span className={styles.choiceTitle}>
                        {item.name} · {item.screenSize}
                      </span>
                      <span className={styles.choiceMeta}>{item.summary}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>{CONFIGURATOR_COPY.finishLabel}</legend>
              <div className={styles.finishGrid}>
                {FINISHES.map((item) => {
                  const selected = config.finish === item.id;
                  return (
                    <label
                      key={item.id}
                      className={`${styles.finishCard} ${selected ? styles.choiceSelected : ''} squircle`}
                    >
                      <input
                        type="radio"
                        name="config-finish"
                        value={item.id}
                        checked={selected}
                        onChange={() => onChangeFinish(item.id)}
                        className={styles.radioInput}
                      />
                      <span className={`${styles.swatch} ${styles[`swatch_${item.id}`]}`} aria-hidden="true" />
                      <span className={styles.choiceTitle}>{item.name}</span>
                      <span className={styles.choiceMeta}>{item.description}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>{CONFIGURATOR_COPY.storageLabel}</legend>
              <div className={styles.storageRow}>
                {availableStorage.map((storageOpt) => {
                  const selected = config.storage === storageOpt;
                  const optPrice = getPriceLkr(config.model, storageOpt);
                  return (
                    <label
                      key={storageOpt}
                      className={`${styles.storagePill} ${selected ? styles.choiceSelected : ''} squircle`}
                    >
                      <input
                        type="radio"
                        name="config-storage"
                        value={storageOpt}
                        checked={selected}
                        onChange={() => onChangeStorage(storageOpt)}
                        className={styles.radioInput}
                      />
                      <span className={styles.choiceTitle}>{storageOpt}</span>
                      <span className={styles.choiceMeta}>{formatLkr(optPrice)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </form>

          <div className={`${styles.summaryBar} squircle`}>
            <div aria-live="polite" className={styles.summaryInfo}>
              <p className={styles.summaryTitle}>
                {activeModel.name} · {activeFinish.name} · {config.storage}
              </p>
              <p className={styles.summaryPrice}>{formatLkr(price)}</p>
            </div>
            <a href="#reserve" className={`${styles.ctaBtn} squircle`}>
              {CONFIGURATOR_COPY.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
