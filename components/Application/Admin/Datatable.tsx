import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  useMaterialReactTable,
  MRT_ToggleGlobalFilterButton,
  MRT_ShowHideColumnsButton,
  MRT_ToggleFullScreenButton,
  MRT_ToggleDensePaddingButton,
} from "material-react-table";
import { Tooltip } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import RecyclingIcon from "@mui/icons-material/Recycling";
import DeleteIcon from '@mui/icons-material/RestoreFromTrash'
import RestoreFromTrashIcon from "@mui/icons-material/RestoreFromTrash";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'
import SaveAltIcon from '@mui/icons-material/SaveAlt'
import ButtonLoading from "../ButtonLoading";
import {mkConfig,download,generateCSV} from 'export-to-csv'
import showToast from "@/lib/showToast";
const Datatable = ({
  queryKey,
  fetchUrl,
  columnsConfig,
  initialPageSize = 10,
  exportEndpoint,
  deleteEndpoint,
  deleteType,
  trashView,
  createAction,
  data,
}) => {
  const [columnFilter, setColumnFilter] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  const [rowSelection, setRowSelection] = useState();
  const [exportLoading,setExportLoading] = useState(false)

  const deleteMutation = useDeleteMutation(queryKey,deleteEndpoint)

  const handleDelete = (ids,deleteType)=>{
    let c
    if(deleteType==='PD'){
        c = confirm('Are you sure to delete?')
    }else{
        c = confirm("Are you sure to move into trash?")
    }

    if(c){
        deleteMutation.mutate({ids,deleteType})
        setRowSelection({})
    }

  }

  const handleExport = async(selectedRows)=>{
    setExportLoading(true)
    try{
        const csvConfig = mkConfig({
            fielsSeparator:',',
            decimalSeparator:'.',
            useKeysAsHaeders:true,
            filename:'csv-data '
        })

        if(Object.keys(rowSelection).length>0){
            const rowData = selectedRows.map((row)=>row.original)
            csv = generateCsv(csvConfig)(rowData)
        }else{
            const {data:success} await axios.get(exportEndpoint)
            if(!response.success){
                throw new Error(response.message)
            }

            const rowData = response.data
            csv = generateCSV(csvConfig)(rowData)
        }
        download(csv)

    }catch(error:any){
        showToast('error',error,message)

    }finally{
        setExportLoading(false)
    }
  }
  const {
    data: { data: [], meta } = {},
    isError,
    isRefetching,
    isLoading,
  } = useQuery({
    queryKey: [queryKey, { columnFilter, globalFilter, pagination, sorting }],
    queryFn: async () => {
      const url = new URL(fetchUrl, process.env.NEXT_PUBLIC_BASE_URL);
      url.searchParams.set(
        "start",
        `${pagination.pageIndex * pagination.pageSize}`
      );
      url.searchParams.set("size", `${pagination.pageSize}`);
      url.searchParams.set("filters", JSON.stringify(columnFilter ?? []));
      url.searchParams.set("globalFilter", globalFilter ?? "");
      url.searchParams.set("sorting", JSON.stringify(sorting ?? []));

      const { data: response } = await axios.get(url.href);
      return response;
    },
    placeholderData: keepPreviousData,
  });

  const table = useMaterialReactTable({
    columns: columnsConfig,
    data,
    enableRowSelection: true,
    columnFilterDisplayMode: "popover",
    paginationDisplayMode: "pages",
    enableColumnOrdering: true,
    enableStickyHeader: true,
    enableStickyFooter: true,
    initialState: { showColumnFilters: true },
    manualFiltering: true,
    manualPagination: true,
    manualSorting: true,
    muiToolbarAlertBannerProps: isError
      ? {
          color: "error",
          children: "Error loading data",
        }
      : undefined,

    onColumnFilterChange: setColumnFilter,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    rowCount: data?.meta?.totalRowCount ?? 0,
    onRowSelectionChange: setRowSelection,

    state: {
      columnFilter,
      globalFilter,
      isLoading,
      pagination,
      showAlertBanner: isError,
      showProgressBars: isRefetching,
      sorting,
      rowSelection,
    },
    getRowId: (originalRow) => originalRow._id,
    renderToolbarInternalActions: ({ table }) => (
      <>
        <MRT_ToggleGlobalFilterButton table={table} />
        <MRT_ShowHideColumnsButton table={table} />
        <MRT_ToggleFullScreenButton table={table} />
        <MRT_ToggleDensePaddingButton table={table} />

        {deleteType !== "PD" && (
          <Tooltip title="Recycle Bin">
            <Link href={trashView}>
              <IconButton />
              <RecyclingIcon />
            </Link>
          </Tooltip>
        )}

        {deleteType !== "SD" && (
          <Tooltip title="Delete All ">
            <IconButton  disabled={!table.getIsSomeRowSelected()&& !table.getIsAllRoeSelected()}onClick={()=>handleDelete(Object.keys(rowSelection),deleteType)}
>

              <DeleteIcon/>
              <RecyclingIcon />
            </IconButton>
          </Tooltip>
        )}

        {deleteType !== "PD" && (
          <Tooltip title="Restore Data">

                          <IconButton  disabled={!table.getIsSomeRowSelected()&& !table.getIsAllRoeSelected()}onClick={()=>handleDelete(Object.keys(rowSelection),'RSD)}>
<RestoreFromTrashIcon /></IconButton>
          </Tooltip>

           <Tooltip title="Permanent Delete Data">

                          <IconButton  disabled={!table.getIsSomeRowSelected()&& !table.getIsAllRoeSelected()}onClick={()=>handleDelete(Object.keys(rowSelection),deleteType)}>
<DeleteForeverIcon/></IconButton>
          </Tooltip>
        )}
      </>
    ),










    enableRowActions:true,
    positionActionsColumn:'last',
    renderRowActionMenuItems:({row})=>createAction(row,deleteType,handleDelete),


    renderTopToolbarCustomActions:({table})=>(
        <Tooltip>
        <ButtonLoading type="button" text={<><SaveAltIcon/>Export</>} loading={exportLoading} onClick={()=>handleExport(table.getSelectedRowModel().rows)}/>
        </Tooltip>
    )

  });

  return <div></div>;
};
export default Datatable;
