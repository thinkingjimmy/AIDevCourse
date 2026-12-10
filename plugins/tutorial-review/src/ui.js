import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const BUTTON_BASE =
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-tr-accent/30 disabled:pointer-events-none disabled:opacity-50';

const BUTTON_VARIANTS = {
  default: 'bg-tr-accent text-tr-accent-fg shadow-sm hover:bg-tr-accent/90',
  outline: 'border border-tr-border bg-tr-bg text-tr-fg hover:bg-tr-muted',
  ghost: 'text-tr-secondary hover:bg-tr-muted hover:text-tr-fg',
  secondary: 'bg-tr-muted text-tr-fg hover:bg-tr-surface',
  destructive: 'bg-tr-danger text-white hover:bg-tr-danger/90',
  link: 'text-tr-accent underline-offset-4 hover:underline',
};

const BUTTON_SIZES = {
  xs: 'h-6 gap-1 px-2 text-[10px]',
  sm: 'h-7 gap-1.5 px-2.5 text-[11px]',
  default: 'h-8 gap-1.5 px-3 text-xs',
  icon: 'h-7 w-7 p-0',
  'icon-xs': 'h-6 w-6 p-0',
  'icon-sm': 'h-7 w-7 p-0',
};

const BADGE_BASE =
  'inline-flex items-center justify-center gap-1 rounded-full border px-1.5 py-0.5 text-[9px] font-medium leading-none';

const BADGE_VARIANTS = {
  outline: 'border-tr-border bg-transparent text-tr-secondary',
  muted: 'border-transparent bg-tr-muted text-tr-secondary',
  accent: 'border-tr-accent/15 bg-tr-accent/10 text-tr-accent',
  danger: 'border-tr-danger/15 bg-tr-danger/10 text-tr-danger',
  warn: 'border-tr-warn/20 bg-tr-warn/10 text-tr-warn',
  success: 'border-tr-success/20 bg-tr-success/10 text-tr-success',
};

export function createUi(h, React) {
  function Button({ className, variant = 'ghost', size = 'sm', type = 'button', ...props }) {
    return h('button', {
      'data-slot': 'button',
      'data-variant': variant,
      'data-size': size,
      type,
      className: cn(BUTTON_BASE, BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.ghost, BUTTON_SIZES[size] || BUTTON_SIZES.sm, className),
      ...props,
    });
  }

  function Badge({ className, variant = 'outline', ...props }) {
    return h('span', {
      'data-slot': 'badge',
      'data-variant': variant,
      className: cn(BADGE_BASE, BADGE_VARIANTS[variant] || BADGE_VARIANTS.outline, className),
      ...props,
    });
  }

  function Card({ className, ...props }) {
    return h('div', {
      'data-slot': 'plugin-card',
      className: cn('flex min-w-0 flex-col rounded-card border border-tr-border bg-tr-bg text-tr-fg shadow-sm', className),
      ...props,
    });
  }

  function CardHeader({ className, ...props }) {
    return h('div', { 'data-slot': 'card-header', className: cn('flex items-center gap-2 px-3 pt-2.5 pb-1.5', className), ...props });
  }

  function CardContent({ className, ...props }) {
    return h('div', { 'data-slot': 'card-content', className: cn('px-3 pb-2.5', className), ...props });
  }

  function CardFooter({ className, ...props }) {
    return h('div', { 'data-slot': 'card-footer', className: cn('flex items-center justify-end gap-1 px-3 pb-2.5', className), ...props });
  }

  function Input({ className, ...props }) {
    return h('input', {
      'data-slot': 'input',
      className: cn(
        'h-8 w-full min-w-0 rounded-md border border-tr-border bg-tr-bg px-2.5 text-[11px] text-tr-fg outline-none transition placeholder:text-tr-tertiary focus:border-tr-accent focus:ring-2 focus:ring-tr-accent/15',
        className,
      ),
      ...props,
    });
  }

  function Textarea({ className, ...props }) {
    return h('textarea', {
      'data-slot': 'textarea',
      className: cn(
        'min-h-16 w-full rounded-md border border-tr-border bg-tr-bg px-2.5 py-2 text-[11px] leading-relaxed text-tr-fg outline-none transition placeholder:text-tr-tertiary focus:border-tr-accent focus:ring-2 focus:ring-tr-accent/15',
        className,
      ),
      ...props,
    });
  }

  function Separator({ className, ...props }) {
    return h('div', { 'data-slot': 'separator', className: cn('h-px w-full shrink-0 bg-tr-border', className), ...props });
  }

  function Skeleton({ className, ...props }) {
    return h('div', { 'data-slot': 'skeleton', className: cn('animate-pulse rounded-md bg-tr-muted', className), ...props });
  }

  // The plugin cannot import the course site's shadcn Sidebar: that module
  // depends on Next routing, Radix, and the site's React instance. These
  // primitives mirror the same API, data slots, and spacing locally, while
  // inheriting the DSH theme tokens.
  const SidebarContext = React.createContext(null);

  function SidebarProvider({ leftOpen = true, rightOpen = true, onLeftChange, onRightChange, className, children, ...props }) {
    const value = React.useMemo(
      () => ({
        leftOpen,
        rightOpen,
        isOpen: (side) => (side === 'left' ? leftOpen : rightOpen),
        toggle: (side) => {
          if (side === 'left') onLeftChange?.(!leftOpen);
          else onRightChange?.(!rightOpen);
        },
        close: (side) => {
          if (side === 'left') onLeftChange?.(false);
          else onRightChange?.(false);
        },
      }),
      [leftOpen, rightOpen, onLeftChange, onRightChange],
    );
    return h(
      SidebarContext.Provider,
      { value },
      h('div', { ...props, 'data-slot': 'plugin-sidebar-wrapper', className: cn('tr-root', className) }, children),
    );
  }

  function useSidebar() {
    const context = React.useContext(SidebarContext);
    if (!context) throw new Error('Sidebar controls require SidebarProvider');
    return context;
  }

  function Sidebar({ side = 'left', label, className, children, ...props }) {
    const context = React.useContext(SidebarContext);
    const open = context ? context.isOpen(side) : true;
    return h(
      'aside',
      {
        ...props,
        'data-slot': 'plugin-sidebar',
        'data-plugin-sidebar-side': side,
        'data-state': open ? 'expanded' : 'collapsed',
        className: cn(side === 'left' ? 'tr-nav' : 'tr-rail', open && 'is-open', className),
        'aria-label': label,
      },
      children,
    );
  }

  function SidebarInset({ className, ...props }) {
    return h('main', { ...props, 'data-slot': 'plugin-sidebar-inset', className: cn('tr-main', className) });
  }

  function SidebarHeader({ className, ...props }) {
    return h('div', { ...props, 'data-slot': 'plugin-sidebar-header', className: cn('flex shrink-0 flex-col', className) });
  }

  function SidebarContent({ className, ...props }) {
    return h('div', {
      ...props,
      'data-slot': 'plugin-sidebar-content',
      className: cn('flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain', className),
    });
  }

  function SidebarFooter({ className, ...props }) {
    return h('div', { ...props, 'data-slot': 'plugin-sidebar-footer', className: cn('flex shrink-0 flex-col', className) });
  }

  function SidebarGroup({ className, ...props }) {
    return h('div', { ...props, 'data-slot': 'sidebar-group', 'data-sidebar': 'group', className: cn('relative flex w-full min-w-0 flex-col', className) });
  }

  function SidebarMenu({ className, ...props }) {
    return h('ul', { ...props, 'data-slot': 'sidebar-menu', 'data-sidebar': 'menu', className: cn('flex w-full min-w-0 flex-col', className) });
  }

  function SidebarMenuItem({ className, ...props }) {
    return h('li', { ...props, 'data-slot': 'sidebar-menu-item', 'data-sidebar': 'menu-item', className: cn('group/menu-item relative', className) });
  }

  function SidebarMenuButton({ className, type = 'button', ...props }) {
    return h('button', {
      ...props,
      type,
      'data-slot': 'plugin-sidebar-menu-button',
      className: cn(
        'flex h-8 w-full min-w-0 items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none transition-colors hover:bg-tr-muted focus-visible:ring-2 focus-visible:ring-tr-accent/30 disabled:pointer-events-none disabled:opacity-50',
        className,
      ),
    });
  }

  function SidebarMenuSub({ className, ...props }) {
    return h('ul', {
      ...props,
      'data-slot': 'plugin-sidebar-menu-sub',
      className: cn('mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-tr-border px-2.5 py-0.5', className),
    });
  }

  function SidebarMenuSubItem({ className, ...props }) {
    return h('li', { ...props, 'data-slot': 'sidebar-menu-sub-item', 'data-sidebar': 'menu-sub-item', className: cn('group/menu-sub-item relative', className) });
  }

  function SidebarMenuSubButton({ className, isActive = false, ...props }) {
    return h('button', {
      ...props,
      type: 'button',
      'data-slot': 'plugin-sidebar-menu-sub-button',
      'data-active': isActive,
      className: cn(
        'flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sm text-tr-secondary outline-none transition-colors hover:bg-tr-muted hover:text-tr-fg focus-visible:ring-2 focus-visible:ring-tr-accent/30 data-[active=true]:bg-tr-muted data-[active=true]:text-tr-fg',
        className,
      ),
    });
  }

  function SidebarTrigger({ side = 'left', label, className, children, onClick, ...props }) {
    const context = React.useContext(SidebarContext);
    const open = context ? context.isOpen(side) : true;
    return h(
      Button,
      {
        ...props,
        variant: 'ghost',
        size: 'icon-sm',
        'data-slot': 'plugin-sidebar-trigger',
        'aria-expanded': Boolean(open),
        'aria-label': label,
        className: cn('relative', className),
        onClick: (event) => {
          onClick?.(event);
          if (!event.defaultPrevented) context?.toggle(side);
        },
      },
      children,
    );
  }

  return {
    cn,
    Button,
    Badge,
    Card,
    CardHeader,
    CardContent,
    CardFooter,
    Input,
    Textarea,
    Separator,
    Skeleton,
    SidebarProvider,
    Sidebar,
    SidebarInset,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
    SidebarTrigger,
    useSidebar,
  };
}

export const cardClass = 'flex min-w-0 flex-col rounded-card border border-tr-border bg-tr-bg text-tr-fg shadow-sm';
