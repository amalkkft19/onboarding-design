import React, { useState } from "react";
import {
  Page,
  Card,
  BlockStack,
  Text,
  Divider,
  InlineStack,
  Button,
  Icon,
  ProgressBar,
  Box,
  Link
} from "@shopify/polaris";
import { CheckIcon } from "@shopify/polaris-icons";

import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";
import Step4 from "../components/Step4";
import Step5 from "../components/Step5";

export default function Onboarding() {
  // Dummy states for demo purposes
  const [steps, setSteps] = useState({
    widget: "payment",
    badgesAdded: false,
    installed: false,
    widgetStatus: "",
  });

  const [activeStep, setActiveStep] = useState(5);
  const stepsTotal = 4;
  const completedCount = Object.values(steps).filter(Boolean).length;

  const onAction = (key, value) => {
    setSteps((prev) => ({ ...prev, [key]: value }));
  };

  const tasksCompleted = completedCount === stepsTotal;

  return (
    <Page fullWidth>
      <BlockStack gap="400" padding="400">
      <Card padding="400">
        <BlockStack gap="100">
          {/* Header */}
          <InlineStack align="space-between" blockAlign="center">
            <BlockStack gap="100">
          <Text as="h2" variant="headingLg">
            Welcome onboard
          </Text>
          <Text>
            Customize the look and functionality of your store without touching code.
          </Text>
          </BlockStack>

          {/* Progress */}
          <InlineStack align="space-between" blockAlign="center">
            {tasksCompleted ? (
              <InlineStack gap="200">
                <Icon source={CheckIcon} tone="success" />
                <Text>Done</Text>
              </InlineStack>
            ) : (
              <BlockStack gap="100" align="center">
              <Text>{completedCount} of {stepsTotal} tasks completed</Text>
               <ProgressBar progress={(completedCount / stepsTotal) * 100} size="small" />
               </BlockStack>
            )}

            {/* {!tasksCompleted && (
              <ProgressBar progress={(completedCount / stepsTotal) * 100} size="small" />
            )} */}
          </InlineStack>
          </InlineStack>
          {/* Steps */}
          <Step1 />
          <Step2
            show={activeStep === 2}
            widget={steps.widget}
            onAction={(v) => onAction("widget", v)}
            updateStep={() => setActiveStep(2)}
          />
          <Step3
            show={activeStep === 3}
            steps={steps}
            updateStep={() => setActiveStep(3)}
          />
          <Step4
            show={activeStep === 4}
            steps={steps}
            updateStep={() => setActiveStep(4)}
            onAction={() => onAction("installed", true)}
            user={{ myshopify_domain: "dummy.myshopify.com" }}
          />
          <Step5
            show={activeStep === 5}
            steps={steps}
            widgetStatus={steps.widgetStatus}
            updateStep={() => setActiveStep(5)}
            onAction={(v) => onAction("widgetStatus", v)}
          />

          {/* Completion */}
          {tasksCompleted && (
            <>
              <Divider />
              <InlineStack align="space-between">
                <Text>Congratulations 🎉 Your store is now configured!</Text>
                <Button variant="primary">Finish</Button>
              </InlineStack>
            </>
          )}
        </BlockStack>
      </Card>

      {/* Skip */}
      <InlineStack align="center" paddingBlockStart="400">
        <Link monochrome removeUnderline>Skip onboarding</Link>
      </InlineStack>
      </BlockStack>
    </Page>
  );
}
