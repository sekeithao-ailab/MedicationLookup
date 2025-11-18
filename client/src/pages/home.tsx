import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, AlertCircle, AlertTriangle } from "lucide-react";
import type { Medication } from "@shared/schema";
import { Link } from "wouter";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  const { data: allMedications = [] } = useQuery<Medication[]>({
    queryKey: ["/api/medications"],
    staleTime: Infinity,
  });

  const { data: searchResults = [], isFetching, isError } = useQuery<Medication[]>({
    queryKey: ["/api/medications", { q: searchQuery }],
    queryFn: async () => {
      const params = new URLSearchParams({ q: searchQuery });
      const response = await fetch(`/api/medications?${params}`, {
        credentials: "include",
      });
      if (!response.ok) {
        const text = (await response.text()) || response.statusText;
        throw new Error(`${response.status}: ${text}`);
      }
      return response.json();
    },
    enabled: !!searchQuery && searchQuery.trim() !== "",
    staleTime: 30000,
  });

  const showResults = searchQuery.trim() !== "";

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelectMedication = (med: Medication) => {
    setSelectedMedication(med);
  };

  const handleSearchAgain = () => {
    setSelectedMedication(null);
  };

  if (isError) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-12">
          <Card className="p-8 text-center">
            <AlertCircle className="mx-auto mb-4 h-16 w-16 text-destructive" />
            <h2 className="mb-2 text-2xl font-bold text-foreground">Unable to Load Medications</h2>
            <p className="text-lg text-muted-foreground">
              Please refresh the page or contact Hope Street Health Center for assistance.
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-12">
        {!selectedMedication ? (
          <>
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="text-center flex-1">
                <h1 className="mb-3 text-[32px] font-bold leading-tight text-primary" data-testid="text-page-title">
                  Hope Street Health - Medication Lookup
                </h1>
                <p className="text-base text-foreground md:text-lg">
                  Find information about your medications
                </p>
              </div>
              <Link href="/admin" data-testid="link-admin">
                <Button variant="outline" size="sm">Admin</Button>
              </Link>
            </div>

            <Card className="mb-6 p-6 shadow-md">
              <div className="relative mb-3">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Type medication name..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="h-14 pl-12 text-lg"
                  data-testid="input-search"
                  autoFocus
                />
              </div>
              <p className="text-sm text-muted-foreground" data-testid="text-search-example">
                Try: Lisinopril, Metformin, or Zoloft
              </p>
            </Card>

            {showResults && (
              isFetching ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="p-4">
                      <Skeleton className="mb-2 h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {searchResults.length > 0 ? (
                    searchResults.map((med, index) => (
                      <Card
                        key={index}
                        className="min-h-[44px] cursor-pointer p-4 transition-colors hover-elevate active-elevate-2"
                        onClick={() => handleSelectMedication(med)}
                        data-testid={`card-medication-${index}`}
                      >
                        <h3 className="text-lg font-bold text-foreground" data-testid={`text-generic-name-${index}`}>
                          {med.genericName}
                        </h3>
                        <p className="break-words text-base text-muted-foreground" data-testid={`text-brand-names-${index}`}>
                          {med.brandNames.join(", ")}
                        </p>
                      </Card>
                    ))
                  ) : (
                    <Card className="p-6 text-center">
                      <AlertCircle className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
                      <p className="mb-2 text-lg text-foreground" data-testid="text-no-results">
                        No medication found for "{searchQuery}"
                      </p>
                      {allMedications.length > 0 && (
                        <>
                          <p className="mb-4 text-base text-muted-foreground">
                            Try searching for one of these common medications:
                          </p>
                          <div className="space-y-2">
                            {allMedications.slice(0, 5).map((med, index) => (
                              <button
                                key={index}
                                onClick={() => handleSearch(med.genericName)}
                                className="min-h-[44px] block w-full rounded-md bg-secondary p-3 text-left text-base transition-colors hover-elevate active-elevate-2"
                                data-testid={`button-suggested-${index}`}
                              >
                                <span className="font-semibold">{med.genericName}</span>
                                <span className="text-muted-foreground"> - {med.brandNames.join(", ")}</span>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </Card>
                  )}
                </div>
              )
            )}
          </>
        ) : (
          <div>
            <Card className="mb-6 p-6 shadow-md">
              <h2 className="mb-6 text-[28px] font-bold leading-tight text-primary" data-testid="text-medication-name">
                {selectedMedication.genericName}
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    BRAND NAMES
                  </h3>
                  <p className="break-words text-lg leading-relaxed text-foreground" data-testid="text-brand-names">
                    {selectedMedication.brandNames.join(", ")}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    PRIMARY USE
                  </h3>
                  <p className="text-lg leading-relaxed text-foreground" data-testid="text-primary-use">
                    {selectedMedication.primaryUse}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    HOW TO TAKE
                  </h3>
                  <p className="text-lg leading-relaxed text-foreground" data-testid="text-how-to-take">
                    {selectedMedication.howToTake}
                  </p>
                </div>

                <div className="rounded-lg bg-warning-bg p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-warning-text" />
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-warning-text">
                      WARNINGS
                    </h3>
                  </div>
                  <p className="text-lg font-semibold leading-relaxed text-warning-text" data-testid="text-warnings">
                    {selectedMedication.warnings}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    COMMON SIDE EFFECTS
                  </h3>
                  <p className="text-lg leading-relaxed text-foreground" data-testid="text-side-effects">
                    {selectedMedication.commonSideEffects}
                  </p>
                </div>
              </div>
            </Card>

            <Button
              onClick={handleSearchAgain}
              className="h-12 w-full text-base font-semibold md:w-auto md:px-8"
              data-testid="button-search-again"
            >
              Search Again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
