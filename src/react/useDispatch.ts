import { useStore } from './useStore';

export function useDispatch() {
    return useStore().dispatch;
}
