import toast from 'react-hot-toast';

export const useToast = () => {
  return {
    toast: {
      success: (message: string) => toast.success(message),
      error: (message: string) => toast.error(message),
      loading: (message: string) => toast.loading(message),
      promise: <T,>(
        promise: Promise<T>,
        messages: {
          loading: string;
          success: string;
          error: string;
        }
      ) => toast.promise(promise, messages),
      dismiss: (toastId?: string) => toast.dismiss(toastId),
      custom: (content: React.ReactNode, options?: any) => toast.custom(content, options),
    },
  };
};
