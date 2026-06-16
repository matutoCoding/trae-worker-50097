import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import type { ServiceStep } from '@/types';

interface ServiceStepsProps {
  steps: ServiceStep[];
}

const ServiceSteps: React.FC<ServiceStepsProps> = ({ steps }) => {
  return (
    <View className={styles.stepsContainer}>
      {steps.map((step, index) => (
        <View key={step.key} className={styles.stepItem}>
          <View className={styles.stepLineContainer}>
            {index < steps.length - 1 && (
              <View 
                className={`${styles.stepLine} ${step.status === 'done' ? styles.stepLineDone : ''}`}
              />
            )}
          </View>
          <View className={styles.stepContent}>
            <View className={`${styles.stepCircle} ${
              step.status === 'done' ? styles.stepCircleDone : 
              step.status === 'active' ? styles.stepCircleActive : styles.stepCirclePending
            }`}>
              {step.status === 'done' ? (
                <Text className={styles.stepCheckIcon}>✓</Text>
              ) : (
                <Text className={styles.stepIndex}>{index + 1}</Text>
              )}
            </View>
            <View className={styles.stepText}>
              <Text className={`${styles.stepTitle} ${
                step.status === 'done' || step.status === 'active' ? styles.stepTitleActive : ''
              }`}>{step.title}</Text>
              <Text className={styles.stepDesc}>{step.description}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

export default ServiceSteps;
