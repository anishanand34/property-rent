import * as React from 'react';
import { addDays, format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export default function DatePickerWithRange({
  className,
  setDateRange,
  bookedRanges = [],
}) {
  const [date, setDate] = React.useState({
    from: new Date(),
    to: addDays(Date.now(), 5),
  });

  React.useEffect(() => {
    if (!date) {
      setDate({ from: new Date(), to: new Date() });
    } else {
      setDateRange(date);
    }
  }, [date]);

  const disabledMatchers = [
    { before: new Date(new Date().setDate(new Date().getDate() - 1)) },
    ...bookedRanges,
  ];

  return (
    <div className={cn('grid gap-2', className)}>
      <Popover>
        <PopoverTrigger
          asChild
          className="border-none text-black hover:bg-transparent"
        >
          <Button
            id="date"
            variant={'outline'}
            className={cn(
              'w-[300px] justify-start text-left font-normal',
              !date && 'text-muted-foreground',
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, 'LLL dd, y')} -{'>'}{' '}
                  {format(date.to, 'LLL dd, y')}
                </>
              ) : (
                format(date.from, 'LLL dd, y')
              )
            ) : (
              <span className="text-base font-semibold">Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={1}
            disabled={disabledMatchers}
            modifiers={{ booked: bookedRanges }}
            modifiersClassNames={{
              booked: 'bg-red-200 text-red-900 line-through',
            }}
          />
          {bookedRanges.length > 0 && (
            <div className="flex items-center gap-2 border-t px-4 py-2 text-sm text-gray-600">
              <span className="h-3 w-3 rounded bg-red-200"></span>
              Booked dates
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}