import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMedicationSchema, type Medication, type InsertMedication } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";

export default function Admin() {
  const { toast } = useToast();
  const [editingMedication, setEditingMedication] = useState<Medication | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const { data: medications = [], isLoading } = useQuery<Medication[]>({
    queryKey: ["/api/medications"],
  });

  const form = useForm<InsertMedication>({
    resolver: zodResolver(insertMedicationSchema),
    defaultValues: {
      genericName: "",
      brandNames: [],
      primaryUse: "",
      howToTake: "",
      warnings: "",
      commonSideEffects: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertMedication) => {
      const response = await apiRequest("POST", "/api/medications", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medications"] });
      toast({ title: "Success", description: "Medication added successfully" });
      setIsAddingNew(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add medication", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: InsertMedication }) => {
      const response = await apiRequest("PATCH", `/api/medications/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medications"] });
      toast({ title: "Success", description: "Medication updated successfully" });
      setEditingMedication(null);
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update medication", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/medications/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medications"] });
      toast({ title: "Success", description: "Medication deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete medication", variant: "destructive" });
    },
  });

  const handleEdit = (med: Medication) => {
    setEditingMedication(med);
    setIsAddingNew(false);
    form.reset({
      genericName: med.genericName,
      brandNames: med.brandNames,
      primaryUse: med.primaryUse,
      howToTake: med.howToTake,
      warnings: med.warnings,
      commonSideEffects: med.commonSideEffects,
    });
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingMedication(null);
    form.reset({
      genericName: "",
      brandNames: [],
      primaryUse: "",
      howToTake: "",
      warnings: "",
      commonSideEffects: "",
    });
  };

  const handleCancel = () => {
    setIsAddingNew(false);
    setEditingMedication(null);
    form.reset();
  };

  const onSubmit = (data: InsertMedication) => {
    if (editingMedication) {
      updateMutation.mutate({ id: editingMedication.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleBrandNamesChange = (value: string) => {
    const brandNamesArray = value
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name.length > 0);
    form.setValue("brandNames", brandNamesArray);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-[32px] font-bold leading-tight text-primary" data-testid="text-admin-title">
              Medication Database Admin
            </h1>
            <p className="text-base text-muted-foreground">
              Add, edit, or remove medications from the database
            </p>
          </div>
          <Link href="/" data-testid="link-home">
            <Button variant="outline">Back to Search</Button>
          </Link>
        </div>

        <div className="mb-8">
          <Button
            onClick={handleAddNew}
            className="min-h-[44px]"
            disabled={isAddingNew || !!editingMedication}
            data-testid="button-add-medication"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Medication
          </Button>
        </div>

        {(isAddingNew || editingMedication) && (
          <Card className="mb-8 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">
                {editingMedication ? "Edit Medication" : "Add New Medication"}
              </h2>
              <Button variant="ghost" size="icon" onClick={handleCancel} data-testid="button-cancel-form">
                <X className="h-4 w-4" />
              </Button>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="genericName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Generic Name *</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., Lisinopril" data-testid="input-generic-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="brandNames"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Brand Names * (comma-separated)</FormLabel>
                      <FormControl>
                        <Input
                          value={field.value.join(", ")}
                          onChange={(e) => handleBrandNamesChange(e.target.value)}
                          placeholder="e.g., Prinivil, Zestril"
                          data-testid="input-brand-names"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="primaryUse"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Use *</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Describe what the medication treats" data-testid="input-primary-use" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="howToTake"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How to Take *</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Instructions for taking the medication" data-testid="input-how-to-take" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="warnings"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Warnings *</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Important warnings for patients" data-testid="input-warnings" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="commonSideEffects"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Common Side Effects *</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="List common side effects" data-testid="input-side-effects" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-3">
                  <Button
                    type="submit"
                    className="min-h-[44px]"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    data-testid="button-submit-medication"
                  >
                    {editingMedication ? "Update Medication" : "Add Medication"}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancel} className="min-h-[44px]">
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </Card>
        )}

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">All Medications ({medications.length})</h2>
          
          {isLoading ? (
            <Card className="p-6 text-center">
              <p className="text-muted-foreground">Loading medications...</p>
            </Card>
          ) : medications.length === 0 ? (
            <Card className="p-6 text-center">
              <p className="text-muted-foreground">No medications in database</p>
            </Card>
          ) : (
            medications.map((med, index) => (
              <Card key={med.id} className="p-4" data-testid={`card-medication-${index}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground" data-testid={`text-generic-${index}`}>
                      {med.genericName}
                    </h3>
                    <p className="text-sm text-muted-foreground">{med.brandNames.join(", ")}</p>
                    <p className="mt-2 text-sm text-foreground">{med.primaryUse}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEdit(med)}
                      disabled={isAddingNew || !!editingMedication}
                      data-testid={`button-edit-${index}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete ${med.genericName}?`)) {
                          deleteMutation.mutate(med.id);
                        }
                      }}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-${index}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
