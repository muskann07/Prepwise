"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,

} from "./ui/dialog";

function DeleteInterviewBtn({ id }: { id: string }) {
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleDeleteInterview = async (id: string) => {
    try {
      const res = await fetch(`/api/interview/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok || !data.success)
        throw new Error(data.message || "Error in deleting interview");
      toast.success("Interview Deleted");
      window.location.reload();
    } catch (error) {
      console.log("Error in deleting interview", error);
      toast.error("Error in deleting interview");
    }
  };

  return (
    <>
      <Button
        className="bg-red-500 cursor-pointer hover:bg-red-600"
        onClick={() => setDialogOpen(true)}
      >
        Delete
      </Button>

      {/* Confirmation Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={(open) => setDialogOpen(open)}>
        <DialogContent>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this interview? This action cannot
            be undone.
          </DialogDescription>
          <DialogFooter>
            <Button
              onClick={() => setDialogOpen(false)}
              variant="outline"
              className="mr-2"
            >
              Cancel
            </Button>
            <Button
              className="bg-red-500 hover:bg-red-600"
              onClick={() => {
                handleDeleteInterview(id);
                setDialogOpen(false); // Close the dialog after confirming
              }}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default DeleteInterviewBtn;
