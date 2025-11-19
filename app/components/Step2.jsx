import { Card, InlineStack, Text, BlockStack, Select, Icon, Box } from "@shopify/polaris";
import { AlertCircleIcon, CheckCircleIcon } from "@shopify/polaris-icons";
import { useState } from "react";

export default function Step2({ show, widget, onAction, updateStep }) {
  const [selectedWidget, setSelectedWidget] = useState(widget || "");

  const iconSource = selectedWidget ? CheckCircleIcon : AlertCircleIcon;

  return (
    <Box padding={100} background={!show ? "bg-fill" : "bg-fill-disabled" }borderRadius="150">
      <InlineStack gap="200" blockAlign="start" onClick={updateStep}>
        <Box>

        <Icon source={iconSource} tone={selectedWidget ? "success" : "subdued"} />
        </Box>
        <BlockStack gap={100}>
            <Text as={show?"strong": "h6"}>Add your first widget</Text>
            {show && (
                <BlockStack gap="100" padding="300">
                <Text>Select a widget to get started.</Text>

                <Select
                    options={[
                    { label: "Select", value: "" },
                    { label: "Payment badges", value: "payment" },
                    { label: "Sales badge", value: "sales" },
                    ]}
                    value={selectedWidget}
                    onChange={(val) => {
                    setSelectedWidget(val);
                    onAction(val);
                    }}
                />
                </BlockStack>
            )}
        </BlockStack>
       </InlineStack>
    </Box>
  );
}
