<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col :md="cols_left" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                  <date-picker
                    :label="$t('from_date')"
                    @returnValue="modelSearch.P_FROM_DT = $event"
                    :inputValue="modelSearch.P_FROM_DT"
                  ></date-picker>
                  <date-picker
                    :label="$t('to_date')"
                    @returnValue="modelSearch.P_TO_DT = $event"
                    :inputValue="modelSearch.P_TO_DT"
                  ></date-picker>
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchLeft"
                    :loading="isProcessing"                    
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                </v-col>
              </v-row>

              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('so_no')"
                    v-model="modelSearch.P_SLIP_NO"
                    @keypress.enter="onSearchLeft"
                  />
                </v-col>
              </v-row>

              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('os_partner')"
                    v-model="modelSearch.P_PARTNER_SEARCH"
                    @keypress.enter="onSearchLeft"
                  />
                </v-col>
              </v-row>

            <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                  <v-select
                    :label="$t('line')"
                    v-model="modelSearch.P_LINE_PK"
                    :items="itemLine_S"
                    item-value="PK"
                    item-text="NAME"
                    persistent-hint
                    :disabled="isProcessing"
                    dense
                    hide-details
                    class="pt-1"
                  ></v-select>
                </v-col>
              </v-row>
           

              <v-row
                align="center"
                justify="space-between"
                no-gutters
                class="py-1"
              >
                <v-col md="8" sm="8" lg="8" xl="8" cols="12" class="py-1">
                  <v-select
                    :label="$t('status')"
                    v-model="modelSearch.P_STATUS"
                    :items="itemStatus_S"
                    item-value="CODE"
                    item-text="NAME"
                    persistent-hint
                    :disabled="isProcessing"
                    dense
                    hide-details
                  ></v-select>
                </v-col>
                <v-col md="4" sm="4" lg="4" xl="4" cols="12" class="py-1">
                  <v-checkbox
                    dense
                    hide-details
                    class="mt-0"
                    :color="currentTheme"
                    :label="$t('user')"
                    v-model="modelSearch.P_EMP_YN"
                    :value="modelSearch.P_EMP_YN ? 'Y' : 'N'"
                  />
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col md="12">
                   <DataGridView
                    ref="grdLeft"
                    :header="[
                      {
                        dataField: 'STATUS',
                        caption: this.$t('status'),
                        allowEditing: false
                      },
                      {
                        dataField: 'SLIP_NO',
                        caption: this.$t('so_no'),
                        allowEditing: false
                      },
                      {
                        dataField: 'PARTNER_NAME',
                        caption: this.$t('os_partner'),
                        allowEditing: false
                      },
                      {
                        dataField: 'TLG_PB_LINE_PK',
                        caption: this.$t('line'),
                        allowEditing: false
                      },
                      {
                        dataField: 'CLOSE_DT',
                        caption: this.$t('slip_date'),
                        allowEditing: false,
                        dataType: 'date'
                      }
                      
                    ]"
                    sel_procedure="LG_SEL_4091030_1"
                    select_mode="Single"
                    :auto_load="false"
                    :max_height="heightGridLeft"
                    :filter_paras="[
                      this.modelSearch.P_FROM_DT,
                      this.modelSearch.P_TO_DT,
                      this.modelSearch.P_SLIP_NO,
                      this.modelSearch.P_PARTNER_SEARCH,
                      this.modelSearch.P_LINE_PK,
                      this.modelSearch.P_STATUS,
                      this.modelSearch.P_EMP_PK,
                      this.modelSearch.P_EMP_YN
                    ]"
                    @onSelectionChanged="onSelectionChangedLeft"
                    @cellClick="OncellClickGridLeft"
                    @is_process="isProcessing = $event"
                  />
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="cols_right" class="pa-2">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="d-flex align-center">
              <v-btn
                class="ma-1 pr-1"
                icon
                tile
                color="success"
                @click="onShowLeft"                
              >
                <v-icon>{{
                  this.isShowLeft == true
                    ? "mdi-arrow-left-thick"
                    : "mdi-arrow-right-thick"
                }}</v-icon>
              </v-btn>
               <v-text-field
                clearable
                dense
                hide-details
                persistent-hint
                :label="$t('slip_no')"
                v-model="modelMaster.SLIP_NO"
                class="pl-1 pr-1"
              />
              <date-picker
                :label="$t('slip date')"
                @returnValue="modelMaster.CLOSE_DT = $event"
                :inputValue="modelMaster.CLOSE_DT"
              ></date-picker>
             
               <date-control type='months' :value="modelMaster.YEAR" @returnValue="modelMaster.OUTS_MONTH = $event" :label="$t('month_close')"  />
               <date-picker
                    :label="$t('from_date')"
                    @returnValue="modelMaster.FROM_DT = $event"
                    :inputValue="modelMaster.FROM_DT"
                  ></date-picker>
                  <date-picker
                    :label="$t('to_date')"
                    @returnValue="modelMaster.TO_DT = $event"
                    :inputValue="modelMaster.TO_DT"
                  ></date-picker>
                            

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="isProcessing"
                    @click="onAddNew_Master"
                    v-on="on"
                    color="success"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-plus-thick</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("add_new") }}</span>
              </v-tooltip>

                <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSave_Master"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("save") }}</span>
              </v-tooltip>

               <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="isProcessing"
                    @click="onDelete_Master"
                    v-on="on"
                    color="error"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("delete") }}</span>
              </v-tooltip>


               <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile                  
                    :disabled="isProcessing"
                    @click="onProcessData"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-cog</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("process") }}</span>
              </v-tooltip>
             
            
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="modelMaster.STATUS=='3'?true:false"
                    @click="onConfirmApprove"
                    v-on="on"
                    color="#29B6F6"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-check</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("approve") }}</span>
              </v-tooltip>

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="modelMaster.STATUS=='3'?false:true"
                    @click="onConfirmCancel"
                    v-on="on"
                    color="error"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-cancel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("cancel") }}</span>
              </v-tooltip>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col md="12" class="d-flex align-center">
             <v-text-field
                persistent-hint
                hide-details
                dense
                readonly
                clearable
                :label="$t('os_partner')"
                v-model="modelMaster.PARTNER_NAME"
                @click:clear="onClearBillTo"
                @dblclick="onClickLabel('BILL_TO')"
                :placeholder="$t('doubleclick_to_get_data')"
                :disabled="isProcessing"
                class="pr-2"
              />
              <v-text-field
                :label="$t('charger_id')"
                v-model="modelMaster.EMP_ID"
                @dblclick="openEmployeeDialog"
                :readonly="true"
                dense
                hide-details
                persistent-hint
                disabled
                @click:clear="onClearEmp"
                placeholder=" "
                class="pr-2"
              ></v-text-field>

              <v-text-field
                :label="$t('charger_name')"
                v-model="modelMaster.FULL_NAME"
                @dblclick="openEmployeeDialog"
                :readonly="true"
                dense
                hide-details
                persistent-hint
                disabled
                @click:clear="onClearEmp"
                placeholder=" "
                class="pr-2"
              ></v-text-field>
             
              <v-select
                :label="$t('line')"
                v-model="modelMaster.TLG_PB_LINE_PK"
                :items="itemLine_M"
                item-text="NAME"
                item-value="PK"
                placeholder=" "
                persistent-hint
                dense
                hide-details
                class="pr-1"
              />              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="d-flex align-center">
              <v-textarea
                :label="$t('description')"
                rows="1"
                auto-grow
                clearable
                v-model="modelMaster.DESCRIPTION"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row
            align="center"
            justify="space-between"
            no-gutters
            class="clsDetail"
          >         

          <v-btn-toggle
            v-model="selectedTabIndex"
            :color="currentTheme"
            mandatory >
            <v-btn small value="0">
              {{ $t("product") }}
            </v-btn>
  
            <v-btn small value="1">
              {{ $t("material") }}
            </v-btn>
  
            <v-btn small value="2">
              {{ $t("consumption") }}
            </v-btn>
            
          </v-btn-toggle>            

             <v-row
              align="center"
              justify="end"
              no-gutters
              class="clsDetail"
              v-show="selectedTabIndex == 0 ? true : false"             
            >
            <v-col cols="2">
             <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('product_item')"
                   v-model="moldSearchProduct.P_ITEM_SEARCH"  
                   @keypress.enter="onSearchProduct"                
                  />  
            </v-col>            
               <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchProduct"
                    :loading="isProcessing"                    
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
            </v-row>
           <v-card outlined tile v-resize="onResize">
              <DataGridView
                ref="grdDetail"
                v-show="selectedTabIndex == 0 ? true : false"
                :header="[
                  {
                    dataField: 'WAREHOUSE',
                    caption: this.$t('product w/h'),
                    allowEditing: false
                  },                 
                  {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('product_code'),
                    allowEditing: false,
                    dataType: 'date'
                  },
                  {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('product_name'),
                    allowEditing: false
                  },
                  {
                    dataField: 'UOM',
                    caption: this.$t('uom'),
                    allowEditing: false
                  },
                  {
                    dataField: 'PROD_QTY',
                    caption: this.$t('prod qty'),
                    allowEditing: true
                  }
                ]"
                sel_procedure="LG_SEL_4091030_3"            
                select_mode="Single"
                :auto_load="false"
                :max_height="heightGrid_detail"
                :filter_paras="[this.modelMaster.PK , this.moldSearchProduct.P_ITEM_SEARCH]"               
                @onSelectionChanged="onSelectionChangedgrdDetail"
                @cellClick="OncellClickGridLeftgrdDetail"
                @is_process="isProcessing = $event"
              />
            </v-card>
           

            <v-row
              align="center"
              justify="end"
              no-gutters
              class="clsDetail"
              v-show="selectedTabIndex == 1 ? true : false"
            >        
                   
              <v-col cols="2">
             <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('material_item')"
                   v-model="moldSearchMAT.P_ITEM_SEARCH"  
                    @keypress.enter="onSearchMat"                   
                  />  
            </v-col>            
               <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchMat"
                    :loading="isProcessing"                    
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
             <v-col cols="2">
              <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('set_end_qty')"
                    v-model="moldSearchMAT.P_END_QTY"     
                    type="number"             
                    />  
              </v-col>     
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSetActualQty_tab2"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-arrow-down-bold-circle</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("set_end_qty") }}</span>
              </v-tooltip>             
               <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSave_detail2"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("save") }}</span>
              </v-tooltip>             
            </v-row>
            
              
               <v-card outlined tile v-resize="onResize">
              <DataGridView
                ref="grdDetail2"
                v-show="selectedTabIndex == 1 ? true : false"
                :header="[
                  {
                    dataField: 'WAREHOUSE',
                    caption: this.$t('material_w_h'),
                    allowEditing: false
                  },     
                  {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('mat_code'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('material_name'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'UOM',
                    caption: this.$t('uom'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'BEGIN_QTY',
                    caption: this.$t('begin_qty'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'LINE_IN_QTY',
                    caption: this.$t('line_in_qty'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'CONS_QTY',
                    caption: this.$t('stand_cons'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'GAP_QTY',
                    caption: this.$t('gap'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'ACTUAL_USE_QTY',
                    caption: this.$t('acutual_used'),
                    allowEditing: false,
                    formatFloat:2
                  },      
                  {
                    dataField: 'END_QTY',
                    caption: this.$t('end_qty'),
                    allowEditing: false
                  },      
                  {
                    dataField: 'ACTUAL_END_QTY',
                    caption: this.$t('actual_end'),
                    allowEditing: true,
                    dataType:'number'                    
                  }                                                                                                                                                                                                 
                ]"
                sel_procedure="LG_SEL_4091030_4"
                upd_procedure="LG_UPD_4091030_4"
                select_mode="MultipleHideBox"
                :auto_load="false"
                :max_height="heightGrid_detail"
                :filter_paras="[this.modelMaster.PK,this.moldSearchMAT.P_ITEM_SEARCH]"
                :update_paras="[
                    'WAREHOUSE',
                    'ITEM_CODE',
                    'ITEM_NAME',
                    'UOM',
                    'BEGIN_QTY',
                    'LINE_IN_QTY',
                    'CONS_QTY',
                    'GAP_QTY',
                    'ACTUAL_USE_QTY',
                    'END_QTY',
                    'ACTUAL_END_QTY',
                    'TLG_OUTS_CLOSE_DD_PK',
                    'TLG_OUTS_CLOSE_M_PK',
                    'ITEM_PK'
                ]"
                @onSelectionChanged="onSelectionChangedgrdDetail2"
                @cellClick="OncellClickGridLeftgrdDetail2"
                @is_process="isProcessing = $event"
              />
            </v-card>

             <v-row
              align="center"
              justify="end"
              no-gutters
              class="clsDetail"
              v-show="selectedTabIndex == 2 ? true : false"
            >        
                   
              <v-col cols="2">
             <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('product item')"
                   v-model="moldSearchPROD.P_PRO_ITEM_SEARCH"   
                   class="pr-1"   
                   @keypress.enter="onSearchCons"                     
                  />  
            </v-col>   
             <v-col cols="2">
             <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('material_item')"
                   v-model="moldSearchPROD.P_MAT_ITEM_SEARCH"  
                   @keypress.enter="onSearchCons"                     
                  />  
            </v-col>            
               <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchCons"
                    :loading="isProcessing"                    
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
             </v-row>

               <v-card outlined tile v-resize="onResize">
              <DataGridView
                ref="grdDetail3"
                v-show="selectedTabIndex == 2 ? true : false"
                :header="[
                  {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('product_code'),
                    allowEditing: false
                  },
                  {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('product_name'),
                    allowEditing: false
                  },
                  {
                    dataField: 'PROD_UOM',
                    caption: this.$t('uom'),
                    allowEditing: false
                  },
                  {
                    dataField: 'PROD_QTY',
                    caption: this.$t('prod_qty'),
                    allowEditing: false
                  },
                  {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('mat_code'),
                    allowEditing: false
                  },
                  {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('material_name'),
                    allowEditing: false
                  },
                  {
                    dataField: 'MAT_UOM',
                    caption: this.$t('uom'),
                    allowEditing: false
                  },
                  {
                    dataField: 'NEED_QTY',
                    caption: this.$t('need_qty'),
                    allowEditing: false
                  },
                  {
                    dataField: 'CONS_QTY',
                    caption: this.$t('cons_qty'),
                    allowEditing: false
                  },
                  {
                    dataField: 'ACTUAL_USE_QTY',
                    caption: this.$t('acutual_used'),
                    allowEditing: false,
                    formatFloat:2
                  },
                  {
                    dataField: 'WAREHOUSE',
                    caption: this.$t('material_w_h'),
                    allowEditing: false
                  }                                                                                                                                                                                                    
                ]"
                sel_procedure="LG_SEL_4091030_5"
                select_mode="Single"
                :auto_load="false"
                :max_height="heightGrid_detail3"
                :filter_paras="[this.modelMaster.PK , this.moldSearchPROD.P_PRO_ITEM_SEARCH , this.moldSearchPROD.P_MAT_ITEM_SEARCH]"
                @onSelectionChanged="onSelectionChangedgrdDetail3"
                @cellClick="OncellClickGridLeftgrdDetail3"
                @is_process="isProcessing = $event"
              />
            </v-card>
        
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <billto-dialog ref="billtoDialog" @callBackData="mappingBillTo" />
    <confirm-dialog
      ref="confirm_dialog"
      @onConfirm="onUpdMaster('delete')"
    ></confirm-dialog>   

    <confirm-dialog
      ref="confirm_dialog_detail"
      @onConfirm="onDelete_detail"
    ></confirm-dialog> 


     <confirm-dialog
      ref="confirm_dialog_approve"
      @onConfirm="onApprove"
    ></confirm-dialog> 

        <confirm-dialog
      ref="confirm_dialog_cancel"
      @onConfirm="onCancel"
    ></confirm-dialog> 

    <employeedialog
      ref="employeeDialog"
      @callBackData="mappingEmp"
    ></employeedialog>
 
    <alert-dialog ref="alertDialog" />
  </v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import DateControl from '@/components/control/DateControl';
import DxTabs, { DxItem } from "devextreme-vue/tabs";
import DxDataGrid, {
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxSummary,
  DxTotalItem,
  DxColumn,
  DxSelection,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxGroupItem,
  DxGrouping,
  DxGroupPanel,
  DxValueFormat,
  DxScrolling,
  DxExport,
  DxFormat
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import DataGridView from "@/components/control/DataGridView";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import { ValueType } from "exceljs";
import DxSelectBox from "devextreme-vue/select-box";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    DxDataGrid,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling,
    DxExport,
    exportDataGrid,
    DxFormat,
    DataGridView,
    "billto-dialog": PartnerDialog,
    employeedialog: EmployeeDialog,
    confirmDialog,
    "free-item-dialog": FreeItemDialog,
    "alert-dialog": AlertDialog,
    DxTabs,
    DxSelectBox,
    DxItem,
    'date-control': DateControl
    
  },

  data: () => ({
	 modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SLIP_NO: "",
      P_PARTNER_SEARCH: "",
      P_LINE_PK: "",
      P_STATUS: "",
      P_EMP_PK: "",
      P_EMP_YN: "N",
      PK: ""
    },
    itemLine_S:[],
    cols_right: 9,
    cols_left: 3,
    item_mat_wh: [],
    item_prod_wh: [],
    itemLine_M: [],
    itemMatLine: [],
   

   modelMaster: {
      PK				: "",		
      SLIP_NO         : "",
      CLOSE_DT        : "",
      OUTS_MONTH      : "",
      FROM_DT         : "",
      TO_DT           : "",
      PARTNER_PK      : "",
      PARTNER_NAME    : "",
      CHARGER_PK      : "",
      EMP_ID          : "",
      FULL_NAME       : "",
      TLG_PB_LINE_PK  : "",
      DESCRIPTION     : "",
      STATUS          : "",
      _rowstatus: ""
    },
    itemORDER_TYPE_M: [],   
    isShowLeft: true,    
    selectedRowsDataDetail: [],
    currentSelectedRowKeysDetail: [],
    selectedRowsDataDetail2: [],
    currentSelectedRowKeysDetail2: [],
    selectedRowsDataDetail3: [],
    currentSelectedRowKeysDetail3: [],
    selectedTabIndex :0,
    addNewYN:false,
    dialog_os_order: false,
     modelSearchOSDER: {
      P_ORDER_DT_FROM: "",
      P_ORDER_DT_TO: "",
      P_SEARCH_NO: "",
      P_PARTNER_SEARCH: "",
      P_ITEM_SEARCH: "",
      P_TLG_PROD_IN_OUTS_M:""      
    },
    selectedRowsDatagrdOSDER:[],
    currentSelectedRowKeysgrdOSDER:[],
    moldSearchProduct:{
        P_ITEM_SEARCH:""
    },
    moldSearchMAT:{
      P_ITEM_SEARCH:"",
      P_END_QTY:""
    },
    moldSearchPROD:{
      P_PRO_ITEM_SEARCH:'',
      P_MAT_ITEM_SEARCH:''
    }
  }),

  computed: {
   
    
    itemStatus_S() {
      return [
        {
          CODE: "1",
          NAME: this.$t("save")
        },
        {
          CODE: "3",
          NAME: this.$t("approve")
        },
        {
          CODE: "4",
          NAME: this.$t("cancel")
        },
        {
          CODE: "",
          NAME: this.$t("all")
        }
      ];
    },
   
    user() {
      return this.$store.getters["auth/user"];
      
    },  
     heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.57;
          break;
        case "xl":
          return this.windowHeight * 0.67;
          break;
        default:
          return this.windowHeight * 0.57;
      }
    },
    heightGrid_detail() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.58;
          break;
        case "xl":
          return this.windowHeight * 0.67;
          break;
        default:
          return this.windowHeight * 0.58;
      }
    },

    heightGrid_detail3() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.6;
          break;
        case "xl":
          return this.windowHeight * 0.68;
          break;
        default:
          return this.windowHeight * 0.6;
      }
    },

    
  },
  mounted() {       
    this.modelSearch.P_EMP_PK = this.user.PK;
    this.InnitList();
    this.onAddNew_Master();
  },

  created() {},
  watch: {
    
   "modelMaster.PK"(value) {
      this.addNewYN = false;
      this.modelSearchOSDER.P_TLG_PROD_IN_OUTS_M = value
      this.onChangTabData(this.selectedTabIndex)
      // switch (this.selectedTabIndex) {
      //   case "0":
      //     this.$refs.grdDetail.loadData();
      //     break;
      //   case "1":
      //     this.$refs.grdDetail2.loadData();
      //     break;
      //   case "2":
      //     this.$refs.grdDetail3.loadData();
      //     break;
      // }    
    },    
    "modelMaster.PARTNER_NAME"(value)
    {
      this.modelSearchOSDER.P_PARTNER_SEARCH = value      
    },
    selectedTabIndex(value) {
      if (this.addNewYN) {
        return;
      }
      this.onChangTabData(value)

      // switch (this.selectedTabIndex) {
      //   case "0":
      //     this.$refs.grdDetail.loadData();
      //     break;
      //   case "1":
      //     this.$refs.grdDetail2.loadData();
      //     break;
      //   case "2":
      //     this.$refs.grdDetail3.loadData();
      //     break;
      // }
    },
     async "modelMaster.PARTNER_PK"(value) {
      this.item_prod_wh = await this.getDataList("LG_SEL_4091020_WH", [
        "PROD",
        this.modelMaster.PARTNER_PK
      ]);
      this.item_mat_wh = await this.getDataList("LG_SEL_4091020_WH", [
        "MAT",
        this.modelMaster.PARTNER_PK
      ]);
      this.itemLine_M = await this.getDataList("LG_SEL_4091020_LINE", [
        "PROD",
        this.modelMaster.PARTNER_PK
      ]);
      this.itemMatLine = await this.getDataList("LG_SEL_4091020_LINE", [
        "MAT",
        this.modelMaster.PARTNER_PK
      ]);

      
    }
  }  ,

  methods: {
   async InnitList() {
      const promises = [
      this.itemLine_S = await this.getDataList("LG_SEL_4091030_LINE")
      ];
      
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_ID = this.user.EMP_ID;
      this.modelMaster.FULL_NAME = this.user.USER_NAME;
      this.itemLine_S.unshift({
        PK:'',
        NAME:'ALL'
      })
      
      await Promise.all(promises);
    },
    onSearchLeft() {
      this.$refs.grdLeft.loadData();
    },
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    onAddNew_Master() {
      this.addNewYN = true;
      this.modelMaster.PK			   	= "",		
      this.modelMaster.SLIP_NO         	= "",
      this.modelMaster.CLOSE_DT        	=  this._CurrentDate(""),
      this.modelMaster.OUTS_MONTH      	= "",
      this.modelMaster.FROM_DT         	=  this._CurrentDate(""),
      this.modelMaster.TO_DT           	=  this._CurrentDate(""),
      this.modelMaster.PARTNER_PK      	=  "",
      this.modelMaster.PARTNER_NAME    	= "",
	  this.modelMaster.CHARGER_PK 		= this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_ID 			= this.user.EMP_ID;
      this.modelMaster.FULL_NAME 		= this.user.USER_NAME;
      this.modelMaster.TLG_PB_LINE_PK  	= "",
      this.modelMaster.DESCRIPTION     	= "",
      this.modelMaster.STATUS          	= ""
      this.$refs.grdDetail.Clear();
      this.$refs.grdDetail2.Clear();
      this.$refs.grdDetail3.Clear();
    },

    onDelete_Master() {
      this.$refs.confirm_dialog.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

   onConfirmApprove() {
      this.$refs.confirm_dialog_approve.showConfirm(
        this.$t("do_you_want_to_approve_data")
      );
    },

  onConfirmCancel() {
      this.$refs.confirm_dialog_cancel.showConfirm(
        this.$t("do_you_want_to_cancel_data"),"warning"
      );
    },

    onCheckDetail()
    {
      let count = 0
     let old_slip_no = ''    
     let itemList = this.$refs.grdDetail.getDataSource()
     this.$refs.grdDetail.getDataSource().forEach(function(element) {
       if(element.REF_NO != old_slip_no )
       {
         count++
       }  
       else 
       {
         if(itemList.filter(x=>x.REF_NO == element.REF_NO && x.ITEM_CODE == element.ITEM_CODE ).length > 1)      
         {
            count++
         }
       }

       if(count > 1)
       {
         return count
       }

        old_slip_no = element.REF_NO
    })    
    return count      
    },



    async onSave_Master(p_action='i') {
     
      try {  
        // if(p_action != 'd')  
        // {
        //   let check_count = this.onCheckDetail()
        //   if(check_count > 1)
        //   {
        //     this.showNotification(
        //         "warning",
        //         this.$t("order master is different or master order and item dupplicate.can not select"),
        //         "",
        //         10000
        //       );
        //     return
        //   } 
        // }
        
        let action = "";
        if (this.modelMaster.PK == "") {
          action = "insert";
        } else {
          action = "update";
        }
        const save_master =  await this.onUpdMaster(action)
        //const save_detail = await this.$refs.grdDetail.saveData()
        const save_detail2 = await this.$refs.grdDetail2.saveData()
        const load_detail = await this.onChangTabData(this.selectedTabIndex)  
      } catch (err) {
        console.log(err)
      }     
     
    },   

    async onProcessData() {
      try {
        const load_cons =  await this.onProcessTab("LG_PRO_4091030_PROCESS", [this.modelMaster.PK])
        const load_data = await this.onUpdMaster("select")       
        const load_detail = await this.onChangTabData(this.selectedTabIndex)     
      } catch (err) {
        console.log(err)
      }     
    }, 

    async onApprove() {
      try {
        const load_cons =  await this.onProcessTab("LG_PRO_4091030_APPROVE", [
        this.modelMaster.PK,
        'APPROVE'
      ])
        const load_data = await this.onUpdMaster("select")  
        const load_detail = await this.onChangTabData(this.selectedTabIndex)              

        let status = await this.itemStatus_S.filter(x => x.CODE == this.modelMaster.STATUS)[0].NAME        
        this.$refs.grdLeft.getDataSource().filter(x=>x.PK == this.modelMaster.PK)[0].STATUS = status 
      } catch (err) {
        console.log(err)
      }     
    },

    async onCancel() {
      try {
        const load_cons =  await this.onProcessTab("LG_PRO_4091030_APPROVE", [
        this.modelMaster.PK,
        'CANCEL'
      ])
        const load_data = await this.onUpdMaster("select")            
        const load_detail = await this.onChangTabData(this.selectedTabIndex)              
        const status = await this.itemStatus_S.filter(x => x.CODE == this.modelMaster.STATUS)[0].NAME        
        this.$refs.grdLeft.getDataSource().filter(x=>x.PK == this.modelMaster.PK)[0].STATUS = status
      } catch (err) {
        console.log(err)
      }
    },


    onClickLabel(obj) {
      switch (obj) {
        case "BILL_TO":
          this.$refs.billtoDialog.dialogIsShow = true;
          break;
      }
    },
    mappingBillTo(item) {
      if (item) {
        this.modelMaster.PARTNER_PK = item.PK;
        this.modelMaster.OS_PARTNER_ID = item.PARTNER_ID;
        this.modelMaster.PARTNER_NAME =
          item.PARTNER_ID + " - " + item.PARTNER_NAME;
      }
    },
    onClearBillTo() {
      this.modelMaster.PARTNER_PK = "";
      this.modelMaster.OS_PARTNER_ID = "";
      this.modelMaster.PARTNER_NAME = "";
      this.modelMaster.TO_WH_PK = ''
    },

    openEmployeeDialog() {
      this.$refs.employeeDialog.dialogIsShow = true;
    },

    onClearEmp() {
      this.modelMaster.CHARGER_PK = "";
      this.modelMaster.EMP_ID = "";
      this.modelMaster.FULL_NAME = "";
    },

    mappingEmp(item) {
      this.modelMaster.CHARGER_PK = item.PK;
      (this.modelMaster.EMP_ID = item.EMP_ID),
        (this.modelMaster.FULL_NAME = item.FULL_NAME);
    },

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onSelectionChangedgrdDetail(e) {
      this.selectedRowsDataDetail = e.selectedRowsData;
      this.currentSelectedRowKeysDetail = e.currentSelectedRowKeys;
    },
    onSelectionChangedgrdDetail2(e) {
      this.selectedRowsDataDetail2 = e.selectedRowsData;
      this.currentSelectedRowKeysDetail2 = e.currentSelectedRowKeys;
    },
    onSelectionChangedgrdDetail3(e) {
      this.selectedRowsDataDetail3 = e.selectedRowsData;
      this.currentSelectedRowKeysDetail3 = e.currentSelectedRowKeys;
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_4091030_2",
        updpro: "LG_UPD_4091030_2",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",					
          "SLIP_NO",         
          "CLOSE_DT",        
          "OUTS_MONTH",      
          "FROM_DT",         
          "TO_DT",           
          "PARTNER_PK",      
          "PARTNER_NAME",    
          "CHARGER_PK",      
          "EMP_ID",          
          "FULL_NAME",       
          "TLG_PB_LINE_PK",  
          "DESCRIPTION",     
          "STATUS"
        ],
        data: this.modelMaster
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdLeft
            .getDataSource()
            .map(function(e) {
              return e.PK;
            })
            .indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdLeft.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = { ...rows };
        }
        
      }
    },
    OncellClickGridLeft(e) {      
      this.modelMaster.PK = e.data.PK;
      this.onUpdMaster("select");
    },
    OncellClickGridLeftgrdDetail(e) {},
    OncellClickGridLeftgrdDetail2(e) {},
    OncellClickGridLeftgrdDetail3(e) {},
   
   

   async onDelete_detail() {
       try {
        const detele_detail =  await this.$refs.grdDetail.deleteRows()        
        const save_master = await this.onSave_Master('d')          
      
      } catch (err) {
        console.log(err)
      }
     
    },

    onPopConfirmDel()
    {
       this.$refs.confirm_dialog_detail.showConfirm(this.$t("do_you_want_to_delete"), "warning"); 
    },

    async onProcessTab(p_procedure_name, param) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param
      };
      const result = await this._dsoCall(dso, "process", false);     
      if (result[0] != 0) {
        if(result)
        {
        this.showNotification("success", this.$t("success"), "", 10000);
        }
        return;
      }
    },

   async onLoadCons2() {
      try {
        const load_cons = await this.onProcessTab("LG_PRO_4091020_CONS", [
        this.modelMaster.PK,
        "LOAD_CONS"
      ])
        const load_data = await this.$refs.grdDetail2.loadData()        
      } catch (err) {
        console.log(err)
      }
    },

    async onDeleteCons2() {
      try {
        const load_cons = await this.onProcessTab("LG_PRO_4091020_CONS", [
        this.modelMaster.PK,
        "DEL_CONS"
      ])
        const load_data = await this.$refs.grdDetail2.loadData()        
      } catch (err) {
        console.log(err)
      }
    },

  
    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },

    onSearchOSDER()
    {
      this.$refs.grdOSDER.loadData()
    },
    onSetOsDate()
    {
     
     let count = 0
     let old_master = ''    
     this.selectedRowsDatagrdOSDER.forEach(function(element) {
       if(element.TLG_ORD_OUTS_M_PK != old_master )
       {
         count++
       }
        old_master = element.TLG_ORD_OUTS_M_PK
    })
      if(count > 1)
      {
         this.showNotification(
            "warning",
            this.$t("order master is different.can not select"),
            "",
            10000
          );
        return
      }     

       this.selectedRowsDatagrdOSDER.forEach(item => {
          this.$refs.grdDetail.addRowStruct({
                 PK							               : ""
                ,TLG_PROD_IN_OUTS_M_PK		     : this.modelMaster.PK
                ,SEQ                           : ""
                ,REF_NO                        : item.SLIP_NO
                ,ITEM_CODE                     : item.ITEM_CODE
                ,ITEM_NAME                     : item.ITEM_NAME
                ,UOM                           : item.UOM
                ,IN_QTY                        : item.ORD_QTY
                ,UNIT_PRICE                    : item.UNIT_PRICE
                ,ITEM_AMOUNT                   : item.ITEM_AMOUNT
                ,DESCRIPTION                   : ""
                ,REF_TABLE_NAME                : 'TLG_ORD_OUTS_D'
                ,REF_TABLE_PK                  : item.TLG_ORD_OUTS_D_PK
                ,ITEM_PK                       : item.ITEM_PK
                ,TLG_ORD_OUTS_D_PK             : item.TLG_ORD_OUTS_D_PK
          });
        });
        this.dialog_os_order = false
        this.$refs.grdOSDER.Clear();
    },

   OncellClickgrdOSDER(e) {
     
      this.currentSelectedRowKeysgrdOSDER = e.currentSelectedRowKeys;
    },
  
   onSave_detail2()
   {
     
      this.$refs.grdDetail2.saveData();
   },

   onSetActualQty_tab2()
   {    
     if(this.moldSearchMAT.P_END_QTY == "" || this.moldSearchMAT.P_END_QTY === undefined)
     {
          this.showNotification(
                      "warning",
                      this.$t("please_fill_end_qty_first"),
                      "",
                      10000
                    );
                  return      
     }     
     
      this.selectedRowsDataDetail2.forEach(item => {        
          item.ACTUAL_END_QTY = this.moldSearchMAT.P_END_QTY
          item._rowstatus = 'u'
        });    
   },

     onChangTabData(value)
    {
      switch(value)
      {
          case "0" :
          this.$refs.grdDetail.loadData();
          break;          
          case "1" :
          this.$refs.grdDetail2.loadData();
          break;
          case "2" :
          this.$refs.grdDetail3.loadData();
          break;          
      }
    },

    onSearchProduct()
    {
      this.onChangTabData(this.selectedTabIndex)
    },

    onSearchMat()
    {
      this.onChangTabData(this.selectedTabIndex)
    },
    onSearchCons()
    {
      this.onChangTabData(this.selectedTabIndex)
    }

  
   
  }
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input {
  color: red;
}
.cssTabs {    
    height:25px;
    width: 100%;
    text-align:"center";
    display:"inline-block";
    font-weight: bold;  
    border: 1px;  
}  

</style>
