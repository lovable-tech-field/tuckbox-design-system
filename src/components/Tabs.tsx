import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cx } from "../lib/cx";
import s from "./Tabs.module.css";

export const Tabs = TabsPrimitive.Root;

/** TabsList — outlined pill track. Scrolls sideways on mobile instead of wrapping. */
export const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>>(
  ({ className, ...props }, ref) => <TabsPrimitive.List ref={ref} className={cx(s.list, className)} {...props} />,
);
TabsList.displayName = "TabsList";

export const TabsTrigger = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>>(
  ({ className, ...props }, ref) => <TabsPrimitive.Trigger ref={ref} className={cx(s.trigger, className)} {...props} />,
);
TabsTrigger.displayName = "TabsTrigger";

export const TabsContent = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>>(
  ({ className, ...props }, ref) => <TabsPrimitive.Content ref={ref} className={cx(s.content, className)} {...props} />,
);
TabsContent.displayName = "TabsContent";
