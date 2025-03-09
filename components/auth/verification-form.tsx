"use client";

import { useSearchParams } from "next/navigation";
import { CardWrapper } from "./card-wrapper";
import { PulseLoader } from "react-spinners";
import { useCallback, useEffect, useState } from "react";
import verification from "@/actions/verification";
import { FormError } from "../form-error";
import { FormSuccess } from "../form-success";

export const VerificationForm = () => {
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState<string | undefined>();

  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const initiateVerification = useCallback(() => {
    if (!token) return setError('Missing token!');

    verification(token).then(data => {
      setSuccess(data.success);
      setError(data.error);
    }).catch(error => {
      setError(error);
    });
  }, [token])

  useEffect(() => {
    initiateVerification();
  }, [initiateVerification]);

  return (
    <CardWrapper headerLabel="Please wait while we confirm your email!" backButtonHref="/auth/login" backButtonLabel="Back to login">
      <div className="w-full flex items-center justify-center">
        {!error && !success && <PulseLoader />}
        <FormError message={error} />
        <FormSuccess message={success} />
      </div>
    </CardWrapper>
  );
};
