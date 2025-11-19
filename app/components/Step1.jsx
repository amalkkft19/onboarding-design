import { InlineStack, Text, Icon, Card, Box } from "@shopify/polaris";
import { CheckCircleIcon } from "@shopify/polaris-icons";

export default function Step1() {
  return (
     <Box padding={100}  borderRadius="150">
      <InlineStack gap="200" blockAlign="center">
        <Box>

        <Icon source={CheckCircleIcon} tone="success" />
        </Box>
        <Text >Squid installed successfully</Text>
      </InlineStack>
    </Box>
  );
}
