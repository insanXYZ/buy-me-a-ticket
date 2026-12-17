import { ReactTable, RowData } from "@tanstack/react-table"
import { DataTableFeatures } from "./data-table"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { X } from "lucide-react"

type DataTableToolbarProps<TData extends RowData> = {
  table: ReactTable<DataTableFeatures, TData>
  searchPlaceholder?: string
  searchKey?: string
  // filters?: {
  //   columnId: string
  //   title: string
  //   options: {
  //     label: string
  //     value: string
  //     icon?: React.ComponentType<{ className?: string }>
  //   }[]
  // }[]
}

export function DataTableToolbar<TData extends RowData>({
  table,
  searchPlaceholder = 'Filter...',
  searchKey,
}: DataTableToolbarProps<TData>) {
  const isFiltered =
    table.state.columnFilters.length > 0

  return (
    <div className='flex items-center justify-between'>
      <div className='flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2'>
        {searchKey && (
          <Input
            placeholder={searchPlaceholder}
            value={
              (table.getColumn(searchKey)?.getFilterValue() as string) ?? ''
            }
            onChange={(event) =>
              table.getColumn(searchKey)?.setFilterValue(event.target.value)
            }
            className='h-8 w-37.5 lg:w-62.5'
          />
        )}
        {/* <div className='flex gap-x-2'> */}
        {/*   {filters.map((filter) => { */}
        {/*     const column = table.getColumn(filter.columnId) */}
        {/*     if (!column) return null */}
        {/*     return ( */}
        {/*       <DataTableFacetedFilter */}
        {/*         key={filter.columnId} */}
        {/*         column={column} */}
        {/*         title={filter.title} */}
        {/*         options={filter.options} */}
        {/*       /> */}
        {/*     ) */}
        {/*   })} */}
        {/* </div> */}
        {isFiltered && (
          <Button
            variant='ghost'
            onClick={() => {
              table.resetColumnFilters()
            }}
            className='h-8 px-2 lg:px-3'
          >
            Reset
            <X className='ms-2 h-4 w-4' />
          </Button>
        )}
      </div>
    </div>
  )
}
