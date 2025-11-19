import {
  Card,
  InlineStack,
  Icon,
  Text,
  BlockStack,
  ChoiceList,
  Box
} from "@shopify/polaris";
import { AlertCircleIcon, CheckCircleIcon } from "@shopify/polaris-icons";
import { useState } from "react";

export default function Step5({ show, updateStep, steps, onAction, widgetStatus }) {
  const [status, setStatus] = useState(widgetStatus || "");
  const done = !!status;
  const iconSource = done ? CheckCircleIcon : AlertCircleIcon;

  return (
     <Box padding={100} background={ !show ? "bg-fill" : "bg-fill-disabled"} borderRadius="150">
      <InlineStack gap="200" blockAlign="start" onClick={updateStep}>
        <Box>
        <Icon source={iconSource} tone={done ? "success" : "subdued"} />
        </Box>
        <BlockStack gap={100}>
        <Text as={show?"strong": "h6"}>Verify widget functionality</Text>
        {show && (
            <BlockStack padding="300" gap="100">
            <ChoiceList
                choices={[
                { label: "Widget is working properly", value: "working" },
                { label: "Widget is not working", value: "notWorking" },
                ]}
                selected={[status]}
                onChange={(val) => {
                setStatus(val[0]);
                onAction(val[0]);
                }}
            />
            </BlockStack>
        )}
        </BlockStack>
        </InlineStack>
    </Box>
  );
}
