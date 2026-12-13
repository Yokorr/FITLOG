import { useFormikContext } from 'formik';
import AppButton from '../AppButton';

export type SubmitButtonProps = {
  label: string;
};

export default function SubmitButton({ label }: SubmitButtonProps) {
  const { handleSubmit, isSubmitting } = useFormikContext();

  return (
    <AppButton
      label={isSubmitting ? 'Enregistrement...' : label}
      disabled={isSubmitting}
      onPress={() => handleSubmit()}
    />
  );
}