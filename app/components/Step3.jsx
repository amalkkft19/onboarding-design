import { Card, InlineStack, Icon, Text, BlockStack, CalloutCard, Box, Button, Thumbnail } from "@shopify/polaris";
import { AlertCircleIcon, CheckCircleIcon } from "@shopify/polaris-icons";

export default function Step3({ show, steps, updateStep }) {
  const done = steps?.badgesAdded;
  const iconSource = done ? CheckCircleIcon : AlertCircleIcon;

  return (
     <Box padding={100} background={ !show ? "bg-fill" : "bg-fill-disabled"} borderRadius="150">
      <InlineStack wrap={false} as="div" gap="200" blockAlign="start" onClick={updateStep} width="100%">
        <Box>
            <Icon source={iconSource} tone={done ? "success" : "subdued"} />
        </Box>
        <Box width="100%">
        <BlockStack width="100%" gap={100}>
            <Text as={show?"strong": "h6"} >Add badges</Text>
            {show && (
                <BlockStack padding="300" gap="300">
                <InlineStack align="space-between" blockAlign="start" padding="300" >
                    <BlockStack gap={100}>
                        <Text>Add your badge to increase trust on product pages.</Text>
                        <Box>

                        <Button
                        primary
                        url={`https://your-shopify-store.myshopify.com/admin/themes/current/editor`}
                        target="_blank"              
                        >
                        Open theme editor
                        </Button>
                            </Box>
                    </BlockStack>
                        
                </InlineStack>
                </BlockStack>
            )}
        </BlockStack>
         </Box>
           {show && (
                        <Box >
                        <img
                            src="https://burst.shopifycdn.com/photos/black-leather-choker-necklace_373x@2x.jpg"
                            size="large"
                            alt="Black choker necklace"
                            height={"100px"}
                            width={"100px"}
                            style={{borderRadius:"10px", marginRight: "10px"}}
                        />
                        </Box>
              )}
       </InlineStack>
    </Box>
  );
}
