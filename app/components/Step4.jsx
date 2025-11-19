import { Card, InlineStack, Icon, Text, BlockStack, CalloutCard, Box, Button } from "@shopify/polaris";
import { AlertCircleIcon, CheckCircleIcon } from "@shopify/polaris-icons";

export default function Step4({ show, steps, updateStep, onAction, user }) {
  const done = steps?.installed;
  const iconSource = done ? CheckCircleIcon : AlertCircleIcon;

  const appBlockURL = `https://${user.myshopify_domain}/admin/themes/current/editor`;

  return (
  <Box padding={100} background={ !show ? "bg-fill" : "bg-fill-disabled"} borderRadius="150">
      <InlineStack wrap={false} gap="200" blockAlign="start" onClick={updateStep}>
        <Box>
        <Icon source={iconSource} tone={done ? "success" : "subdued"} />
        </Box>
        <Box width="100%">
        <BlockStack width="100%" gap={100}>
            <Text as={show?"strong": "h6"} >Install badges in store</Text>
            {show && (
                <BlockStack padding="300" gap="300">
                {/* <CalloutCard
                    title="Install badge"
                    primaryAction={{
                    content: "Install",
                    url: appBlockURL,
                    external: true,
                    onAction: onAction,
                    }}
                    illustration="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                >
                    <p>Open the theme editor and add the badge block.</p>
                </CalloutCard> */}
                  <InlineStack align="space-between" blockAlign="start" padding="300" >
                            <BlockStack gap={100}>
                                <Text>Add your badge to increase trust on product pages.</Text>
                                <Box>
                                <Button
                                primary
                                        url={`https://your-shopify-store.myshopify.com/admin/themes/current/editor`}
                                target="_blank"              
                                >
                                Open the theme editor and add the badge block
                                </Button>
                                    </Box>
                            </BlockStack>
                                     
                                </InlineStack>
                </BlockStack>
            )}
        </BlockStack>
        </Box>
            {show && <Box >
                    <img
                        src="https://burst.shopifycdn.com/photos/black-leather-choker-necklace_373x@2x.jpg"
                        size="large"
                        alt="Black choker necklace"
                        height={"100px"}
                        width={"100px"}
                        style={{borderRadius:"10px", marginRight: "10px"}}
                    />
            </Box>}
       </InlineStack>
    </Box>
  );
}
