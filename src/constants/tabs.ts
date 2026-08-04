import DashboardIcon from '@/assets/icons/dashboard.svg';
import WatchIcon from '@/assets/icons/watch.svg';
import MediaIcon from '@/assets/icons/media.svg';
import MoreIcon from '@/assets/icons/more.svg';

export const TABS = {
  Dashboard: {
    label: 'Dashboard',
    Icon: DashboardIcon,
  },
  Watch: {
    label: 'Watch',
    Icon: WatchIcon,
  },
  MediaLibrary: {
    label: 'Media Library',
    Icon: MediaIcon,
  },
  More: {
    label: 'More',
    Icon: MoreIcon,
  },
} as const;