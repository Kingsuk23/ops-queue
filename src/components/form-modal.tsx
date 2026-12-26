"use client";

import { useState } from "react";
import AssignmentForm from "./assignment-form";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

const FormModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-10 w-full">Add assignment</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assignment form</DialogTitle>
        </DialogHeader>
        <AssignmentForm onOpenChange={setOpen} />
      </DialogContent>
    </Dialog>
  );
};

export default FormModal;
