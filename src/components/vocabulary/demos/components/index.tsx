import type { ComponentsTermId } from '@/lib/vocabulary/catalog';
import { ButtonDemo, InputDemo, TextareaDemo, SelectDemo, CheckboxDemo, RadioGroupDemo, SwitchDemo, SliderComponentDemo } from './inputs';
import { ModalDialogDemo, SheetDemo, DrawerDemo, PopoverDemo, TooltipDemo, ToastDemo } from './overlays';
import { AccordionDemo, TabsComponentDemo, StepperDemo, CarouselDemo, NavigationMenuDemo, SidebarComponentDemo, BreadcrumbDemo, PaginationDemo } from './navigation';
import { BadgeDemo, TagDemo, AvatarDemo, CardComponentDemo, DataTableDemo, SeparatorDemo } from './display';
import { SkeletonComponentDemo, SpinnerDemo, ComboboxDemo, CommandMenuDemo, ProgressDemo, EmptyStateComponentDemo } from './feedback';

export function ComponentsDemo({ id }: { id: ComponentsTermId }) {
  switch (id) {
    case 'button': return <ButtonDemo />;
    case 'input': return <InputDemo />;
    case 'textarea': return <TextareaDemo />;
    case 'select': return <SelectDemo />;
    case 'checkbox': return <CheckboxDemo />;
    case 'radio-group': return <RadioGroupDemo />;
    case 'switch': return <SwitchDemo />;
    case 'slider': return <SliderComponentDemo />;
    case 'modal-dialog': return <ModalDialogDemo />;
    case 'sheet': return <SheetDemo />;
    case 'drawer': return <DrawerDemo />;
    case 'popover': return <PopoverDemo />;
    case 'tooltip': return <TooltipDemo />;
    case 'toast': return <ToastDemo />;
    case 'badge': return <BadgeDemo />;
    case 'tag': return <TagDemo />;
    case 'accordion': return <AccordionDemo />;
    case 'tabs': return <TabsComponentDemo />;
    case 'stepper': return <StepperDemo />;
    case 'carousel': return <CarouselDemo />;
    case 'navigation-menu': return <NavigationMenuDemo />;
    case 'sidebar': return <SidebarComponentDemo />;
    case 'breadcrumb': return <BreadcrumbDemo />;
    case 'pagination': return <PaginationDemo />;
    case 'skeleton': return <SkeletonComponentDemo />;
    case 'spinner': return <SpinnerDemo />;
    case 'avatar': return <AvatarDemo />;
    case 'card': return <CardComponentDemo />;
    case 'data-table': return <DataTableDemo />;
    case 'combobox': return <ComboboxDemo />;
    case 'command-menu': return <CommandMenuDemo />;
    case 'progress': return <ProgressDemo />;
    case 'separator': return <SeparatorDemo />;
    case 'empty-state-component': return <EmptyStateComponentDemo />;
  }
}
