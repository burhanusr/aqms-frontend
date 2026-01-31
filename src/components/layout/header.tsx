import { Bell, Search } from 'lucide-react';
import { Button } from '../ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '../ui/input-group';
import { Link, useMatches } from '@tanstack/react-router';
import type { BreadcrumbItem as Crumb } from '@tanstack/react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import React from 'react';

export default function Header() {
  const matches = useMatches();

  const breadcrumbs = matches.flatMap((match) => {
    const value = match.staticData?.breadcrumb;
    if (!value) return [];

    return typeof value === 'function'
      ? ([] as Crumb[]).concat(value(match))
      : ([] as Crumb[]).concat(value);
  });

  if (!breadcrumbs.length) return null;

  return (
    <header className="bg-card sticky top-0 z-50 flex flex-shrink-0 items-center justify-between rounded-t-2xl px-6 py-4">
      <div className="flex flex-1 items-center gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;

              return (
                <React.Fragment key={index}>
                  <BreadcrumbItem>
                    {!isLast && crumb.to ? (
                      <BreadcrumbLink asChild>
                        <Link to={crumb.to}>{crumb.label}</Link>
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                    )}
                  </BreadcrumbItem>

                  {!isLast && <BreadcrumbSeparator />}
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-2">
        <InputGroup className="max-w-sm">
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>

        <Button variant="outline" size="icon" className="cursor-pointer">
          <Bell className="size-5" />
        </Button>
      </div>
    </header>
  );
}
