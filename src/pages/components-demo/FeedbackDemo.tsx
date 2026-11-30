import { useState } from 'react';
import {
    Activity,
    AlertTriangle,
    Bell,
    Calendar as CalendarIcon,
    ChevronDown,
    Cloud,
    Copy,
    CreditCard,
    KeyRound,
    LogOut,
    PanelBottom,
    PanelLeft,
    PanelRight,
    PanelTop,
    Settings,
    SlidersHorizontal,
    Trash2,
    User,
    UserPlus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Descriptions } from '@/components/ui/descriptions';
import { StatusBadge } from '@/components/ui/status-badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ComponentShowcase, type ComponentShowcaseProps } from './ComponentShowcase';

interface FeedbackDemoProps {
    t: ComponentShowcaseProps['t'];
}

function DialogExamples() {
    const [formOpen, setFormOpen] = useState(false);
    const [nodeName, setNodeName] = useState('worker-node-08');
    const [nodeNotes, setNodeNotes] = useState('Production compute node in us-east-1a');

    const handleSaveDialog = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success('Node configuration saved', {
            description: `${nodeName} metadata updated.`,
        });
        setFormOpen(false);
    };

    return (
        <div className="flex flex-wrap gap-3">
            {/* 1. Controlled Form Dialog */}
            <Dialog open={formOpen} onOpenChange={setFormOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline">Form Dialog</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[460px]">
                    <form onSubmit={handleSaveDialog}>
                        <DialogHeader>
                            <DialogTitle>Edit Compute Node</DialogTitle>
                            <DialogDescription>
                                Update node display name and operational notes. Click save when done.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="dialog-node-name">Hostname</Label>
                                <Input
                                    id="dialog-node-name"
                                    value={nodeName}
                                    onChange={(e) => setNodeName(e.target.value)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="dialog-node-notes">Notes</Label>
                                <Textarea
                                    id="dialog-node-notes"
                                    value={nodeNotes}
                                    onChange={(e) => setNodeNotes(e.target.value)}
                                    rows={3}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Save changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* 2. Scrollable Content Dialog */}
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline">Scrollable Dialog</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Cluster Maintenance Policy</DialogTitle>
                        <DialogDescription>
                            Review rolling upgrade constraints before scheduling a window.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="max-h-[260px] overflow-y-auto space-y-3 pr-2 text-sm text-muted-foreground leading-relaxed border-y py-3">
                        <p>
                            1. Drain workloads gracefully with a 120-second PodDisruptionBudget grace period before cordoning each hypervisor host.
                        </p>
                        <p>
                            2. Verify storage replication lag across availability zones remains below 50ms prior to initiating kernel live-patching.
                        </p>
                        <p>
                            3. Automated canary checks monitor p99 latency, packet drop rate, and API error budget for 15 minutes after each batch.
                        </p>
                        <p>
                            4. If any health probe fails consecutively 3 times, the orchestrator halts rollout and triggers automatic rollback to the previous image digest.
                        </p>
                        <p>
                            5. Audit logs and operator signatures are persisted for 365 days in immutable compliance storage.
                        </p>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Decline</Button>
                        </DialogClose>
                        <DialogClose asChild>
                            <Button onClick={() => toast.success('Policy acknowledged')}>Acknowledge</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* 3. Wide Detail Dialog */}
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline">Wide Detail Dialog</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Cloud className="h-5 w-5 text-primary" />
                            prod-k8s-us-east-01
                        </DialogTitle>
                        <DialogDescription>
                            Real-time cluster summary, quota allocation, and control-plane endpoints.
                        </DialogDescription>
                    </DialogHeader>
                    <Descriptions
                        column={2}
                        bordered
                        items={[
                            { label: 'Region / AZ', children: 'us-east-1 (1a, 1b, 1c)' },
                            { label: 'Status', children: <StatusBadge status="Healthy" dot /> },
                            { label: 'Control Plane', children: 'v1.31.2-eks.4' },
                            { label: 'Node Pool', children: '24 / 32 active nodes' },
                            { label: 'CPU Utilization', children: '68% (408 / 600 vCPU)' },
                            { label: 'Memory Utilization', children: '54% (1.3 / 2.4 TiB)' },
                        ]}
                    />
                    <DialogFooter showCloseButton />
                </DialogContent>
            </Dialog>
        </div>
    );
}

function AlertDialogExamples() {
    return (
        <div className="flex flex-wrap gap-3">
            {/* Standard Confirmation */}
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline">Restart Service</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Restart Payment API?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Active connections will be drained during rolling restart. Estimated recovery time is 15 seconds.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => toast.success('Rolling restart triggered')}
                        >
                            Confirm Restart
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Destructive Confirmation */}
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Cluster
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-destructive" />
                            Delete production cluster?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. All attached volumes, snapshots, and VPC peering rules for{' '}
                            <span className="font-mono font-medium text-foreground">prod-cluster-01</span> will be permanently removed.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            variant="destructive"
                            onClick={() => toast.error('Cluster deletion scheduled')}
                        >
                            Delete Permanently
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

function SheetExamples() {
    const [formOpen, setFormOpen] = useState(false);
    const [displayName, setDisplayName] = useState('Pedro Duarte');
    const [role, setRole] = useState('admin');
    const [bio, setBio] = useState('Platform SRE Lead');
    const [alertsEnabled, setAlertsEnabled] = useState(true);

    const handleSaveSheet = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success('Profile drawer saved', {
            description: `${displayName} (${role})`,
        });
        setFormOpen(false);
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
                {/* 1. Interactive Form Drawer */}
                <Sheet open={formOpen} onOpenChange={setFormOpen}>
                    <SheetTrigger asChild>
                        <Button>Form Drawer (Right)</Button>
                    </SheetTrigger>
                    <SheetContent className="sm:max-w-md">
                        <form onSubmit={handleSaveSheet} className="flex h-full flex-col">
                            <SheetHeader>
                                <SheetTitle>Edit Member Permissions</SheetTitle>
                                <SheetDescription>
                                    Update member role, profile summary, and alert routing preferences.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="flex-1 overflow-y-auto space-y-4 px-[var(--ui-panel-padding)] py-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="sheet-name">Display Name</Label>
                                    <Input
                                        id="sheet-name"
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sheet-role">Role</Label>
                                    <Select value={role} onValueChange={setRole}>
                                        <SelectTrigger id="sheet-role">
                                            <SelectValue placeholder="Select a role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="admin">Administrator</SelectItem>
                                            <SelectItem value="editor">Operator</SelectItem>
                                            <SelectItem value="viewer">Read-Only Viewer</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sheet-bio">Notes</Label>
                                    <Textarea
                                        id="sheet-bio"
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        rows={3}
                                    />
                                </div>
                                <div className="flex items-center justify-between rounded-lg border p-3">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="sheet-alerts">On-call Pager Alerts</Label>
                                        <p className="text-xs text-muted-foreground">Receive Sev-1 incident escalations.</p>
                                    </div>
                                    <Switch
                                        id="sheet-alerts"
                                        checked={alertsEnabled}
                                        onCheckedChange={setAlertsEnabled}
                                    />
                                </div>
                            </div>
                            <SheetFooter className="border-t">
                                <div className="flex w-full justify-end gap-2">
                                    <SheetClose asChild>
                                        <Button type="button" variant="outline">Cancel</Button>
                                    </SheetClose>
                                    <Button type="submit">Save changes</Button>
                                </div>
                            </SheetFooter>
                        </form>
                    </SheetContent>
                </Sheet>

                {/* 2. Wide Detail Drawer */}
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline">Wide Detail Drawer</Button>
                    </SheetTrigger>
                    <SheetContent className="sm:max-w-xl">
                        <SheetHeader className="border-b">
                            <div className="flex items-center justify-between pr-6">
                                <SheetTitle>host-sfo-01 · Inspection</SheetTitle>
                                <StatusBadge status="Online" dot />
                            </div>
                            <SheetDescription>
                                Hardware inventory, network interfaces, and recent orchestration events.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="flex-1 overflow-y-auto space-y-6 px-[var(--ui-panel-padding)] py-4">
                            <Descriptions
                                column={2}
                                bordered
                                items={[
                                    { label: 'Private IP', children: '192.168.10.12' },
                                    { label: 'Availability Zone', children: 'us-west-1a' },
                                    { label: 'CPU', children: '64 vCPU (45% used)' },
                                    { label: 'Memory', children: '64 GiB (62% used)' },
                                    { label: 'Kernel', children: '6.8.0-45-generic' },
                                    { label: 'Agent', children: 'v2.4.1-stable' },
                                ]}
                            />
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Recent Host Logs</h4>
                                <div className="rounded-md border bg-muted/40 p-3 font-mono text-xs space-y-1.5 text-muted-foreground">
                                    <div>[15:18:02] INFO  kubelet: node status synced</div>
                                    <div>[15:19:44] INFO  cni-plugin: allocated pod IP 10.244.3.19</div>
                                    <div>[15:21:10] WARN  nvme0n1: SMART wear level at 12%</div>
                                    <div>[15:22:05] INFO  heartbeat: control-plane ack 4ms</div>
                                </div>
                            </div>
                        </div>
                        <SheetFooter className="border-t">
                            <div className="flex w-full justify-between">
                                <Button variant="outline" size="sm" onClick={() => toast.info('Logs copied')}>
                                    <Copy className="mr-2 h-4 w-4" /> Copy Diagnostics
                                </Button>
                                <SheetClose asChild>
                                    <Button size="sm">Close</Button>
                                </SheetClose>
                            </div>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>
            </div>

            {/* 3. Four Directions */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-muted-foreground mr-1">Directions:</span>
                {(
                    [
                        { side: 'left', label: 'Left', icon: PanelLeft },
                        { side: 'right', label: 'Right', icon: PanelRight },
                        { side: 'top', label: 'Top', icon: PanelTop },
                        { side: 'bottom', label: 'Bottom', icon: PanelBottom },
                    ] as const
                ).map(({ side, label, icon: Icon }) => (
                    <Sheet key={side}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="sm">
                                <Icon className="mr-1.5 h-3.5 w-3.5" />
                                {label}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side={side}>
                            <SheetHeader>
                                <SheetTitle>{label} Sheet Drawer</SheetTitle>
                                <SheetDescription>
                                    Rendered with <code className="font-mono text-xs">side=&quot;{side}&quot;</code>.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="px-[var(--ui-panel-padding)] text-sm text-muted-foreground">
                                Use left/right sheets for navigation or detail drawers, and top/bottom sheets for quick banners or mobile action trays.
                            </div>
                            <SheetFooter>
                                <SheetClose asChild>
                                    <Button variant="outline">Close</Button>
                                </SheetClose>
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                ))}
            </div>
        </div>
    );
}

function PopoverExample() {
    const [maxPods, setMaxPods] = useState('110');
    const [burstPercent, setBurstPercent] = useState('25');

    return (
        <div className="flex flex-wrap gap-3">
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline">
                        <SlidersHorizontal className="mr-2 h-4 w-4" />
                        Configure Limits
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                    <div className="grid gap-4">
                        <div className="space-y-1">
                            <h4 className="font-medium leading-none">Node Scheduling Limits</h4>
                            <p className="text-xs text-muted-foreground">
                                Adjust runtime density thresholds for this pool.
                            </p>
                        </div>
                        <div className="grid gap-3">
                            <div className="grid grid-cols-3 items-center gap-3">
                                <Label htmlFor="popover-max-pods">Max Pods</Label>
                                <Input
                                    id="popover-max-pods"
                                    value={maxPods}
                                    onChange={(e) => setMaxPods(e.target.value)}
                                    className="col-span-2 h-8"
                                />
                            </div>
                            <div className="grid grid-cols-3 items-center gap-3">
                                <Label htmlFor="popover-burst">CPU Burst %</Label>
                                <Input
                                    id="popover-burst"
                                    value={burstPercent}
                                    onChange={(e) => setBurstPercent(e.target.value)}
                                    className="col-span-2 h-8"
                                />
                            </div>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
}

function DropdownMenuExample() {
    const [showStatusBar, setShowStatusBar] = useState(true);
    const [showTelemetry, setShowTelemetry] = useState(false);
    const [region, setRegion] = useState('us-east-1');

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    Workspace Actions
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem onSelect={() => toast.info('Profile opened')}>
                        <User />
                        <span>Profile</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => toast.info('Billing opened')}>
                        <CreditCard />
                        <span>Billing</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => toast.info('API Keys opened')}>
                        <KeyRound />
                        <span>API Keys</span>
                        <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <UserPlus />
                        <span>Invite Users</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuItem onSelect={() => toast.success('Invite sent via email')}>
                            <span>Email Invite</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => toast.success('Invite link copied')}>
                            <span>Copy Invite Link</span>
                        </DropdownMenuItem>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                    checked={showStatusBar}
                    onCheckedChange={(checked) => setShowStatusBar(checked === true)}
                >
                    Show Status Bar
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                    checked={showTelemetry}
                    onCheckedChange={(checked) => setShowTelemetry(checked === true)}
                >
                    Live Telemetry Stream
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Default Region</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={region} onValueChange={setRegion}>
                    <DropdownMenuRadioItem value="us-east-1">us-east-1</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="ap-southeast-1">ap-southeast-1</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="eu-central-1">eu-central-1</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => toast.info('Settings opened')}>
                    <Settings />
                    <span>Preferences</span>
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onSelect={() => toast.error('Signed out')}>
                    <LogOut />
                    <span>Log out</span>
                    <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export function FeedbackDemo({ t }: FeedbackDemoProps) {
    return (
        <div className="space-y-12">
                    <ComponentShowcase
                        id="alert"
                        title={t('components.alertExample.title')}
                        description={t('components.alertExample.description')}
                        t={t}
                        preview={
                            <div className="flex flex-col gap-4">
                                <Alert>
                                    <Bell className="h-4 w-4" />
                                    <AlertTitle>Heads up!</AlertTitle>
                                    <AlertDescription>
                                        You can add components to your app using the cli.
                                    </AlertDescription>
                                </Alert>
                                <Alert variant="destructive">
                                    <Activity className="h-4 w-4" />
                                    <AlertTitle>Error</AlertTitle>
                                    <AlertDescription>
                                        Your session has expired. Please log in again.
                                    </AlertDescription>
                                </Alert>
                            </div>
                        }
                        code={`<div className="flex flex-col gap-4">
    <Alert>
        <Bell className="h-4 w-4" />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
            You can add components to your app using the cli.
        </AlertDescription>
    </Alert>
    <Alert variant="destructive">
        <Activity className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
            Your session has expired. Please log in again.
        </AlertDescription>
    </Alert>
</div>`}
                    />
                    <ComponentShowcase
                        id="dialog"
                        title={t('components.dialogExample.title')}
                        description={t('components.dialogExample.description')}
                        t={t}
                        preview={<DialogExamples />}
                        code={`import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

// Form Dialog / Scrollable Dialog / Wide Detail Dialog
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Open Dialog</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-lg">
    <DialogHeader>
      <DialogTitle>Edit Compute Node</DialogTitle>
      <DialogDescription>Update node configuration and save changes.</DialogDescription>
    </DialogHeader>
    <div className="max-h-[260px] overflow-y-auto py-2">
      {/* Form fields or scrollable content */}
    </div>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}
                    />
                    <ComponentShowcase
                        id="alert-dialog"
                        title={t('components.alertDialogExample.title')}
                        description={t('components.alertDialogExample.description')}
                        t={t}
                        preview={<AlertDialogExamples />}
                        code={`import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Cluster</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete production cluster?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete Permanently</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`}
                    />
                    <ComponentShowcase
                        id="sheet"
                        title={t('components.sheetExample.title')}
                        description={t('components.sheetExample.description')}
                        t={t}
                        preview={<SheetExamples />}
                        code={`import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

// Supports side="left" | "right" | "top" | "bottom" and custom width like sm:max-w-xl
<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open Drawer</Button>
  </SheetTrigger>
  <SheetContent side="right" className="sm:max-w-xl">
    <SheetHeader className="border-b">
      <SheetTitle>Host Inspection</SheetTitle>
      <SheetDescription>Inspect host metrics and recent logs.</SheetDescription>
    </SheetHeader>
    <div className="flex-1 overflow-y-auto p-[var(--ui-panel-padding)]">
      {/* Scrollable drawer body */}
    </div>
    <SheetFooter className="border-t">
      <SheetClose asChild>
        <Button variant="outline">Close</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`}
                    />
                    <ComponentShowcase
                        id="popover"
                        title={t('components.popoverExample.title')}
                        description={t('components.popoverExample.description')}
                        t={t}
                        preview={<PopoverExample />}
                        code={`import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Configure Limits</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="grid gap-3">
      <h4 className="font-medium leading-none">Node Scheduling Limits</h4>
      <Input defaultValue="110" className="h-8" />
    </div>
  </PopoverContent>
</Popover>`}
                    />
                    <ComponentShowcase
                        id="dropdown-menu"
                        title={t('components.dropdownMenuExample.title')}
                        description={t('components.dropdownMenuExample.description')}
                        t={t}
                        preview={<DropdownMenuExample />}
                        code={`import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Workspace Actions</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuCheckboxItem checked>Show Status Bar</DropdownMenuCheckboxItem>
    <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
                    />
                    <ComponentShowcase
                        id="toast"
                        title={t('components.toastExample.title')}
                        description={t('components.toastExample.description')}
                        t={t}
                        preview={
                            <Button
                                variant="outline"
                                onClick={() =>
                                    toast("Event has been created", {
                                        description: "Sunday, December 03, 2023 at 9:00 AM",
                                        action: {
                                            label: "Undo",
                                            onClick: () => console.log("Undo"),
                                        },
                                    })
                                }
                            >
                                Show Toast
                            </Button>
                        }
                        code={`<Button
    variant="outline"
    onClick={() =>
        toast("Event has been created", {
            description: "Sunday, December 03, 2023 at 9:00 AM",
            action: {
                label: "Undo",
                onClick: () => console.log("Undo"),
            },
        })
    }
>
    Show Toast
</Button>`}
                    />
                    <ComponentShowcase
                        id="tooltip"
                        title={t('components.tooltipExample.title')}
                        description={t('components.tooltipExample.description')}
                        t={t}
                        preview={
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="outline">Hover</Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Add to library</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        }
                        code={`<TooltipProvider>
    <Tooltip>
        <TooltipTrigger asChild>
            <Button variant="outline">Hover</Button>
        </TooltipTrigger>
        <TooltipContent>
            <p>Add to library</p>
        </TooltipContent>
    </Tooltip>
</TooltipProvider>`}
                    />
                    <ComponentShowcase
                        id="hover-card"
                        title={t('components.hoverCardExample.title')}
                        description={t('components.hoverCardExample.description')}
                        t={t}
                        preview={
                            <HoverCard>
                                <HoverCardTrigger asChild>
                                    <Button variant="link">@nextjs</Button>
                                </HoverCardTrigger>
                                <HoverCardContent className="w-80">
                                    <div className="flex justify-between space-x-4">
                                        <Avatar>
                                            <AvatarImage src="/icon.svg" alt="Aero Cloud" />
                                            <AvatarFallback>VC</AvatarFallback>
                                        </Avatar>
                                        <div className="space-y-1">
                                            <h4 className="text-sm font-semibold">@nextjs</h4>
                                            <p className="text-sm">
                                                The React Framework – created and maintained by @vercel.
                                            </p>
                                            <div className="flex items-center pt-2">
                                                <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />{" "}
                                                <span className="text-xs text-muted-foreground">
                                                    Joined December 2021
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </HoverCardContent>
                            </HoverCard>
                        }
                        code={`<HoverCard>
    <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
    </HoverCardTrigger>
    <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
            <Avatar>
                <AvatarImage src="/icon.svg" alt="Aero Cloud" />
                <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
                <h4 className="text-sm font-semibold">@nextjs</h4>
                <p className="text-sm">
                    The React Framework – created and maintained by @vercel.
                </p>
                <div className="flex items-center pt-2">
                    <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />{" "}
                    <span className="text-xs text-muted-foreground">
                        Joined December 2021
                    </span>
                </div>
            </div>
        </div>
    </HoverCardContent>
</HoverCard>`}
                    />
                    <ComponentShowcase
                        id="progress"
                        title={t('components.progressExample.title')}
                        description={t('components.progressExample.description')}
                        t={t}
                        preview={
                            <div className="w-full max-w-md space-y-5">
                                <div className="space-y-1.5">
                                    <p className="text-sm text-muted-foreground">Default (33%)</p>
                                    <Progress value={33} showValue />
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-sm text-muted-foreground">Success (68%)</p>
                                    <Progress value={68} variant="success" showValue />
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-sm text-muted-foreground">Warning (50%)</p>
                                    <Progress value={50} variant="warning" showValue />
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-sm text-muted-foreground">Destructive (25%)</p>
                                    <Progress value={25} variant="destructive" showValue />
                                </div>
                            </div>
                        }
                        code={`<Progress value={33} showValue />
<Progress value={68} variant="success" showValue />
<Progress value={50} variant="warning" showValue />
<Progress value={25} variant="destructive" showValue />`}
                    />
                    <ComponentShowcase
                        id="skeleton"
                        title={t('components.skeletonExample.title')}
                        description={t('components.skeletonExample.description')}
                        t={t}
                        preview={
                            <div className="flex items-center space-x-4">
                                <Skeleton className="h-12 w-12 rounded-full" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-[250px]" />
                                    <Skeleton className="h-4 w-[200px]" />
                                </div>
                            </div>
                        }
                        code={`<div className="flex items-center space-x-4">
    <Skeleton className="h-12 w-12 rounded-full" />
    <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
    </div>
</div>`}
                    />
                    <ComponentShowcase
                        id="context-menu"
                        title={t('components.contextMenuExample.title')}
                        description={t('components.contextMenuExample.description')}
                        t={t}
                        preview={
                            <ContextMenu>
                                <ContextMenuTrigger className="flex h-[150px] w-full max-w-md items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground select-none hover:bg-muted/40 transition-colors">
                                    Right click inside this area to inspect context menu
                                </ContextMenuTrigger>
                                <ContextMenuContent className="w-64">
                                    <ContextMenuItem inset>
                                        Back
                                        <ContextMenuShortcut>⌘[</ContextMenuShortcut>
                                    </ContextMenuItem>
                                    <ContextMenuItem inset disabled>
                                        Forward
                                        <ContextMenuShortcut>⌘]</ContextMenuShortcut>
                                    </ContextMenuItem>
                                    <ContextMenuItem inset>
                                        Reload
                                        <ContextMenuShortcut>⌘R</ContextMenuShortcut>
                                    </ContextMenuItem>
                                    <ContextMenuSub>
                                        <ContextMenuSubTrigger inset>More Tools</ContextMenuSubTrigger>
                                        <ContextMenuSubContent className="w-48">
                                            <ContextMenuItem>Save Page As...</ContextMenuItem>
                                            <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                                            <ContextMenuSeparator />
                                            <ContextMenuItem>Developer Tools</ContextMenuItem>
                                        </ContextMenuSubContent>
                                    </ContextMenuSub>
                                    <ContextMenuSeparator />
                                    <ContextMenuCheckboxItem checked>
                                        Show Bookmarks Bar
                                        <ContextMenuShortcut>⌘⇧B</ContextMenuShortcut>
                                    </ContextMenuCheckboxItem>
                                    <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
                                    <ContextMenuSeparator />
                                    <ContextMenuRadioGroup value="pedro">
                                        <ContextMenuLabel inset>People</ContextMenuLabel>
                                        <ContextMenuSeparator />
                                        <ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
                                        <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
                                    </ContextMenuRadioGroup>
                                </ContextMenuContent>
                            </ContextMenu>
                        }
                        code={`<ContextMenu>
  <ContextMenuTrigger className="flex h-[150px] w-full items-center justify-center border border-dashed">
    Right click inside this area
  </ContextMenuTrigger>
  <ContextMenuContent className="w-64">
    <ContextMenuItem inset>Back <ContextMenuShortcut>⌘[</ContextMenuShortcut></ContextMenuItem>
    <ContextMenuItem inset>Reload <ContextMenuShortcut>⌘R</ContextMenuShortcut></ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked>Show Bookmarks Bar</ContextMenuCheckboxItem>
  </ContextMenuContent>
</ContextMenu>`}
                    />
        </div>
    );
}
