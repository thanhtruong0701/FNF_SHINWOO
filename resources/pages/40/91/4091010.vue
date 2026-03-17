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
                    @returnValue="modelSearch.FROM_DATE = $event"
                    :inputValue="modelSearch.FROM_DATE"
                  ></date-picker>
                  <date-picker
                    :label="$t('to_date')"
                    @returnValue="modelSearch.TO_DATE = $event"
                    :inputValue="modelSearch.TO_DATE"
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
                    v-model="modelSearch.INS_NO"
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
                    v-model="modelSearch.OS_PARTNER"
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
                    :label="$t('item')"
                    v-model="modelSearch.ITEM"
                    @keypress.enter="onSearchLeft"
                  />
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
                    v-model="modelSearch.STATUS"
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
                    v-model="modelSearch.USER_YN"
                    :value="modelSearch.USER_YN ? 'Y' : 'N'"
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
                        dataField: 'ORDER_DT',
                        caption: this.$t('order_date'),
                        allowEditing: false,
                        dataType: 'date'
                      },
                      {
                        dataField: 'PARTNER_NAME',
                        caption: this.$t('partner_name'),
                        allowEditing: false
                      }
                    ]"
                    sel_procedure="LG_SEL_4091010_1"
                    select_mode="Single"
                    :auto_load="false"
                    :max_height="heightGridLeft"
                    :filter_paras="[
                      this.modelSearch.FROM_DATE,
                      this.modelSearch.TO_DATE,
                      this.modelSearch.INS_NO,
                      this.modelSearch.OS_PARTNER,
                      this.modelSearch.ITEM,
                      this.modelSearch.STATUS,
                      this.modelSearch.USER_PK,
                      this.modelSearch.USER_YN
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
              <date-picker
                :label="$t('order_date')"
                @returnValue="modelMaster.ORDER_DT = $event"
                :inputValue="modelMaster.ORDER_DT"
              ></date-picker>
              <v-text-field
                clearable
                dense
                hide-details
                persistent-hint
                :label="$t('so_no')"
                v-model="modelMaster.SLIP_NO"
                class="pl-1 pr-1"
              />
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
                clearable
                dense
                hide-details
                :label="$t('po_num')"
                v-model="modelMaster.PO_NO"
              />
               <v-select
                    :label="$t('order_type')"
                    v-model="modelMaster.ORD_TYPE"
                    :items="itemORD_TYPE"
                    item-value="CODE"
                    item-text="NAME"
                    persistent-hint
                    :disabled="isProcessing"
                    dense
                    hide-details
                  ></v-select>

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="isProcessing"
                    @click="onAddNew_Master"
                    v-on="on"
                    color="success"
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
                :label="$t('charger_id')"
                v-model="modelMaster.EMP_ID"
                @dblclick="openEmployeeDialog"
                :readonly="true"
                dense
                hide-details
                persistent-hint
                disabled
                @click:clear="onClearEmp"
                :placeholder="$t('double_click_open_popup')"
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
                :placeholder="$t('double_click_open_popup')"
                class="pr-2"
              ></v-text-field>

              <v-select
                :label="$t('ccy')"
                v-model="modelMaster.CCY"
                :items="itemCCY"
                item-text="NAME"
                item-value="CODE"
                placeholder=" "
                persistent-hint
                dense
                hide-details
                class="pr-1"
              />

              <date-picker
                :label="$t('etd')"
                @returnValue="modelMaster.ETD = $event"
                :inputValue="modelMaster.ETD"
              ></date-picker>
              <span>&nbsp</span>
              <date-picker
                :label="$t('eta')"
                @returnValue="modelMaster.ETA = $event"
                :inputValue="modelMaster.ETA"
              ></date-picker>
              <span>&nbsp</span>
              <v-select
                :label="$t('transfer_from_wh')"
                v-model="modelMaster.FROM_WH_PK"
                :items="item_trans_from_wh"
                item-text="WH_NAME"
                item-value="PK"
                placeholder=" "
                persistent-hint
                dense
                hide-details
                class="pr-1"
              />
              <v-select
                :label="$t('transfer_to_wh')"
                v-model="modelMaster.TO_WH_PK"
                :items="item_trans_to_wh"
                item-text="WH_NAME"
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
              {{ $t("detail") }}
            </v-btn>
  
            <v-btn small value="1">
              {{ $t("cons") }}
            </v-btn>
  
            <v-btn small value="2">
              {{ $t("sum_cons") }}
            </v-btn>
            
          </v-btn-toggle>            

     <!--   <DxTabs 
        :items="Itemtab"
        :selected-index.sync="selectedTabIndex" 
        item-template="item"           
        :scroll-by-content="true"
        :show-nav-buttons="true"
        column-resizing-mode="widget"
        >
        <template #item="{ data }"  >
          <div class="cssTabs">
            {{data.text}}
          </div>
        </template>  
      </DxTabs> -->
     
            <v-row
              align="center"
              justify="end"
              no-gutters
              class="clsDetail"
              v-show="selectedTabIndex==0?true:false"
            >
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    color="#E57373"
                    @click="onClickButton('btnFreeItem')"
                    :disabled="modelMaster.PK==''?true:false"
                    :title="$t('btn_freeitem')"
                    :loading="isProcessing"
                    v-bind="on"
                  >
                    <v-icon>mdi-package-variant-closed</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_freeitem") }}</span>
              </v-tooltip>

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="isProcessing"
                    @click="onPopConfirmDel"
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
            </v-row>
           
          
                <v-card outlined tile v-resize="onResize">
                  <DataGridView
                    ref="grdDetail"
                    v-show="selectedTabIndex == 0 ? true : false"                    
                    :header="[
                      {
                        dataField: 'SEQ',
                        caption: this.$t('seq'),
                        allowEditing: false
                      },
                      {
                        dataField: 'REF_NO',
                        caption: this.$t('ref_no'),
                        allowEditing: false
                      },
                      {
                        dataField: 'ITEM_CODE',
                        caption: this.$t('item_code'),
                        allowEditing: false,
                        dataType: 'date'
                      },
                      {
                        dataField: 'ITEM_NAME',
                        caption: this.$t('item_name'),
                        allowEditing: false
                      },
                      {
                        dataField: 'UOM',
                        caption: this.$t('uom'),
                        allowEditing: false
                      },
                      {
                        dataField: 'ORD_QTY',
                        caption: this.$t('order_qty'),
                        allowEditing: true
                      },
                      {
                        dataField: 'UNIT_PRICE',
                        caption: this.$t('unit_price'),
                        allowEditing: true,
                        formatFloat: 2
                      },
                      {
                        dataField: 'ITEM_AMOUNT',
                        caption: this.$t('amount'),
                        allowEditing: false,
                        formatFloat: 2
                      },
                      {
                        dataField: 'DESCRIPTION',
                        caption: this.$t('remark'),
                        allowEditing: true
                      }
                    ]"
                    sel_procedure="LG_SEL_4091010_3"
                    upd_procedure="LG_UPD_4091010_3"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="heightGrid_detail"
                    :filter_paras="[this.modelMaster.PK]"
                    :update_paras="[
                      'PK',
                      'TLG_ORD_OUTS_M_PK',
                      'SEQ',
                      'REF_NO',
                      'ITEM_CODE',
                      'ITEM_NAME',
                      'UOM',
                      'ORD_QTY',
                      'UNIT_PRICE',
                      'ITEM_AMOUNT',
                      'DESCRIPTION',
                      'TABLE_NAME',
                      'TABLE_PK',
                      'ITEM_PK'
                    ]"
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
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile                  
                    :disabled="isProcessing"
                    @click="onLoadCons2"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-cog</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("load_cons") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    color="error"
                    :disabled="isProcessing"
                    @click="onDeleteCons2"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-delete-forever</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("delete_cons") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSavetab2"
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
                        dataField: 'PRODUCT_CODE',
                        caption: this.$t('product_code'),
                        allowEditing: false
                      },
                      {
                        dataField: 'PRODUCT_NAME',
                        caption: this.$t('product_name'),
                        allowEditing: false
                      },

                      {
                        dataField: 'PRODUCT_UOM',
                        caption: this.$t('product_uom'),
                        allowEditing: false
                      },
                      {
                        dataField: 'PRODUCT_QTY',
                        caption: this.$t('product_qty'),
                        allowEditing: false,
                        dataType: 'number'
                      },
                      {
                        dataField: 'MATERIAL_CODE',
                        caption: this.$t('material_code'),
                        allowEditing: false
                      },
                      {
                        dataField: 'MATERIAL_NAME',
                        caption: this.$t('material_name'),
                        allowEditing: false
                      },
                      {
                        dataField: 'MATERIAL_UOM',
                        caption: this.$t('material_uom'),
                        allowEditing: false
                      },
                      {
                        dataField: 'NEED_QTY',
                        caption: this.$t('need_qty'),
                        allowEditing: true,
                        dataType: 'number'
                      },
                      {
                        dataField: 'LOSS_RATE',
                        caption: this.$t('loss_rate'),
                        allowEditing: true,
                        dataType: 'number'
                      },
                      {
                        dataField: 'CONS_QTY',
                        caption: this.$t('consumption_qty'),
                        allowEditing: false,
                        formatFloat: 3
                      },
                      {
                        dataField: 'TOTAL_QTY',
                        caption: this.$t('total_qty'),
                        allowEditing: false,
                        formatFloat: 3
                      }
                    ]"
                    sel_procedure="LG_SEL_4091010_4"
                    upd_procedure="LG_UPD_4091010_4"
                    select_mode="Single"
                    :auto_load="false"
                    :max_height="heightGrid_detail"
                    :filter_paras="[this.modelMaster.PK]"
                    :update_paras="[
                      'PRODUCT_CODE',
                      'PRODUCT_NAME',
                      'PRODUCT_UOM',
                      'PRODUCT_QTY',
                      'MATERIAL_CODE',
                      'MATERIAL_NAME',
                      'MATERIAL_UOM',
                      'NEED_QTY',
                      'LOSS_RATE',
                      'CONS_QTY',
                      'TOTAL_QTY',
                      'PK',
                      'TLG_ORD_OUTS_D_PK',
                      'TLG_ORD_OUTS_M_PK'
                    ]"
                    @onSelectionChanged="onSelectionChangedgrdDetail2"
                    @cellClick="OncellClickGridLeftgrdDetail2"
                    @is_process="isProcessing = $event"                    
                  />
                </v-card>

                <v-card outlined tile v-resize="onResize">
                  <DataGridView
                    ref="grdDetail3"
                    v-show="selectedTabIndex == 2 ? true : false"
                    :header="[
                      {
                        dataField: 'MATERIAL_CODE',
                        caption: this.$t('material_code'),
                        allowEditing: false
                      },
                      {
                        dataField: 'MATERIAL_NAME',
                        caption: this.$t('material_name'),
                        allowEditing: false
                      },

                      {
                        dataField: 'MATERIAL_UOM',
                        caption: this.$t('material_uom'),
                        allowEditing: false
                      },
                      {
                        dataField: 'TOTAL_QTY',
                        caption: this.$t('total_qty'),
                        allowEditing: false,
                        dataType: 'number'
                      },
                      {
                        dataField: 'TRANSFER_YN',
                        caption: this.$t('transfer_y_n'),
                        allowEditing: false
                      }
                    ]"
                    sel_procedure="LG_SEL_4091010_5"                    
                    select_mode="Single"
                    :auto_load="false"
                    :max_height="heightGrid_detail3"
                    :filter_paras="[this.modelMaster.PK]"                  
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

    <employeedialog
      ref="employeeDialog"
      @callBackData="mappingEmp"
    ></employeedialog>
    <free-item-dialog
      ref="refFreeItemDialog"
      @callBackData="callBackFreeItem"
    />
        <confirm-dialog
      ref="confirm_dialog_approve"
      @onConfirm="onApprove"
    ></confirm-dialog> 

        <confirm-dialog
      ref="confirm_dialog_cancel"
      @onConfirm="onCancel"
    ></confirm-dialog>  

    <alert-dialog ref="alertDialog" />
  </v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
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
    DxItem
    
  },

  data: () => ({
    modelSearch: {
      FROM_DATE: "",
      TO_DATE: "",
      INS_NO: "",
      OS_PARTNER: "",
      ITEM: "",
      STATUS: "",
      USER_PK: "",
      USER_YN: "N",
      PK: ""
    },
    cols_right: 9,
    cols_left: 3,
    item_trans_from_wh: [],
    item_trans_to_wh: [],
   

    modelMaster: {
      PK: "",
      ORDER_DT: "",
      SLIP_NO: "",
      PARTNER_PK: "",
      PARTNER_NAME: "",
      PO_NO: "",
      CHARGER_PK: "",
      EMP_ID: "",
      FULL_NAME: "",
      CCY: "",
      ETD: "",
      ETA: "",
      DESCRIPTION: "",
      STATUS: "",
      OS_PARTNER_ID: "",
      FROM_WH_PK: "",
      TO_WH_PK: "",
      ORD_TYPE:"",
      _rowstatus: ""
    },
 
    itemCCY: [],
    isShowLeft: true,    
    selectedRowsDataDetail: [],
    currentSelectedRowKeysDetail: [],
    selectedRowsDataDetail2: [],
    currentSelectedRowKeysDetail2: [],
    selectedRowsDataDetail3: [],
    currentSelectedRowKeysDetail3: [],
    selectedTabIndex :0,
    addNewYN:false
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
    itemORD_TYPE()
    {
      return [
          {
          CODE: "MAT",
          NAME: this.$t("include_material")
        },
        {
          CODE: "NON_MAT",
          NAME: this.$t("not_include_mat")
        }
      ]
    },
    user() {
      return this.$store.getters["auth/user"];
      
    },
    searchTypeList() {
      return [
        { text: this.$t("obj_id"), value: "OBJ_ID" },
        { text: this.$t("obj_name"), value: "OBJ_NAME" }
      ];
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
    this.modelSearch.USER_PK = this.user.PK;
    this.InnitList();
    this.onAddNew_Master();
  },

  created() {},
  watch: {
   
    "modelMaster.PK"(value) {     
      this.addNewYN=false
      this.onChangTabData(this.selectedTabIndex)
      // switch(this.selectedTabIndex)
      // {
      //     case "0" :
      //     this.$refs.grdDetail.loadData();
      //     break;          
      //     case "1" :
      //     this.$refs.grdDetail2.loadData();
      //     break;
      //     case "2" :
      //     this.$refs.grdDetail3.loadData();
      //     break;          
      // }
    },
     "modelMaster.PARTNER_PK"(value)
      {
          this.getItemWarehouseTo()         
      } ,
    selectedTabIndex(value)
    {     
      if(this.addNewYN)
      {
        return
      }
      this.onChangTabData(this.selectedTabIndex)

      //  switch(value)
      //   {
      //       case "0" :
      //       this.$refs.grdDetail.loadData();
      //       break;          
      //       case "1" :
      //       this.$refs.grdDetail2.loadData();
      //       break;
      //       case "2" :
      //       this.$refs.grdDetail3.loadData();
      //       break;          
      //   }
    }   
  }  ,

  methods: {
    async InnitList() {
      const promises = [
        (this.itemCCY = await this._getCommonCode(
          "LGCM0100",
          this.user.TCO_COMPANY_PK
        )),
        this.getItemWarehouse()
      ];
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_ID = this.user.EMP_ID;
      this.modelMaster.FULL_NAME = this.user.USER_NAME;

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
      this.addNewYN=true
      this.modelMaster.PK = "";
      this.modelMaster.ORDER_DT = this._CurrentDate("");
      (this.modelMaster.SLIP_NO = ""),
        (this.modelMaster.PARTNER_PK = ""),
        (this.modelMaster.PARTNER_NAME = ""),
        (this.modelMaster.PO_NO = ""),
	    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_ID = this.user.EMP_ID;
      this.modelMaster.FULL_NAME = this.user.USER_NAME;
        (this.modelMaster.CCY = ""),
        (this.modelMaster.ETD = this._CurrentDate(""));
      this.modelMaster.ETA = this._CurrentDate("");
      (this.modelMaster.DESCRIPTION = ""),
        (this.modelMaster.STATUS = ""),
        (this.modelMaster.OS_PARTNER_ID = ""),
        (this.modelMaster.FROM_WH_PK = ""),
        (this.modelMaster.TO_WH_PK = ""),
        (this.modelMaster.ORD_TYPE = ""),
        (this.modelMaster._rowstatus = "")

        this.$refs.grdDetail.Clear()
        this.$refs.grdDetail2.Clear()
        this.$refs.grdDetail3.Clear()

    },

    onDelete_Master() {
      this.$refs.confirm_dialog.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

    // onDelete_Detail() {
    //    this.$refs.confirm_dialog_detail.showConfirm(this.$t("do_you_want_to_delete"), "warning"); 
    // },

    /*async onSave_Master() {
      let action = "";
      if (this.modelMaster.PK == "") {
        action = "insert";
      } else {
        action = "update";
      }

      this.onUpdMaster(action).then(value => {
        this.$refs.grdDetail.saveData();
      });
    },*/

        async onSave_Master() {
     
      try {
        let action = "";
        if (this.modelMaster.PK == "") {
          action = "insert";
        } else {
          action = "update";
        }
        const save_master =  await this.onUpdMaster(action)
        const save_detail = await this.$refs.grdDetail.saveData()
        const save_detail2 = await this.$refs.grdDetail2.saveData()
        const load_detail = await this.onChangTabData(this.selectedTabIndex) 
        
      } catch (err) {
        console.log(err)
      }     
     
    },   

    // onApprove() {

    //   if (this.modelMaster.PK == "") {
    //     return;
    //   }
      
    //   this.onProcessTab("LG_PRO_4091010_APPROVE", [
    //     this.modelMaster.PK,
    //     'APPROVE'
    //   ]).then(function() {
    //     this.onUpdMaster("select")
    //   });
    // },

    async onApprove() {
      try {
        const load_cons =  await this.onProcessTab("LG_PRO_4091010_APPROVE", [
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
        const load_cons =  await this.onProcessTab("LG_PRO_4091010_APPROVE", [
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


    // onCancel() {

    //    if (this.modelMaster.STATUS != "3") {
    //     return;
    //   }
    //   this.onProcessTab("LG_PRO_4091010_APPROVE", [
    //     this.modelMaster.PK,
    //     'CANCEL'
    //   ]).then(function() {
    //     this.onUpdMaster("select")
    //   });
    // },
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
        selpro: "LG_SEL_4091010_2",
        updpro: "LG_UPD_4091010_2",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "ORDER_DT",
          "SLIP_NO",
          "PARTNER_PK",
          "PARTNER_NAME",
          "PO_NO",
          "CHARGER_PK",
          "EMP_ID",
          "FULL_NAME",
          "CCY",
          "ETD",
          "ETA",
          "DESCRIPTION",
          "STATUS",
          "FROM_WH_PK",
          "TO_WH_PK",
          "ORD_TYPE"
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

    onClickButton(obj) {
      switch (obj) {
        case "btnFreeItem":
          if (this.modelMaster.PK == "") {
            this.$refs.alertDialog.showAlert(
              "error",
              "Error",
              "PLEASE_INPUT_MASTER"
            );
            return;
          }
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
      }
    },

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          this.$refs.grdDetail.addRowStruct({
            PK: "",
            TLG_ORD_OUTS_M_PK: this.modelMaster.PK,
            SEQ: "",
            REF_NO: "",
            ITEM_CODE: item.ITEM_CODE,
            ITEM_NAME: item.ITEM_NAME,
            UOM: item.UOM,
            ORD_QTY: null,
            UNIT_PRICE: null,
            ITEM_AMOUNT: null,
            DESCRIPTION: "",
            TABLE_NAME: "",
            TABLE_PK: "",
            ITEM_PK: item.TLG_IT_ITEM_PK
          });
        });
      }
    },

    /*onDelete_detail() {
      this.$refs.grdDetail.deleteRows();   
      this.onSave_Master()
     
    },*/

    async onDelete_detail() {
       try {
        const detele_detail =  await this.$refs.grdDetail.deleteRows()
        const save_master = await this.onSave_Master()          
      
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
        const load_cons = await this.onProcessTab("LG_PRO_4091010_CONS", [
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
        const load_cons = await this.onProcessTab("LG_PRO_4091010_CONS", [
        this.modelMaster.PK,
        "DEL_CONS"
      ])
        const load_data = await this.$refs.grdDetail2.loadData()        
      } catch (err) {
        console.log(err)
      }
    },

    // onLoadCons2() {
     
    //   const p = Promise.resolve(12)
    // .then(result => console.log(result)) // 12
    // .then(res => Promise.reject(new Error('Dừng lại nhanh')))
    // .then(() => 'Cười thêm phát nữa là tym anh đứt phanh')
    // .catch(err => console.error(err)) // Error: Dừng lại nhanh

    //   this.onProcessTab("LG_PRO_4091010_CONS", [
    //     this.modelMaster.PK,
    //     "LOAD_CONS"
    //   ]).then(function() {        
    //     this.$refs.grdDetail2.loadData();        
    //   });
    // },
    

    // onDeleteCons2() {
    //   if (this.$refs.grdDetail2.getDataSource().length == 0) {
    //     return;
    //   }
    //   this.onProcessTab("LG_PRO_4091010_CONS", [
    //     this.modelMaster.PK,
    //     "DEL_CONS"
    //   ]).then(function() {
    //     this.$refs.grdDetail2.loadData();
    //   });
    // },
    onSavetab2() {
      this.$refs.grdDetail2.saveData();
    },
    async getItemWarehouse() {
      const dso = {
        type: "list",
        selpro: "LG_PRO_4091010_LST_WH"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.item_trans_from_wh = result;        
      } else {
        this.item_trans_from_wh = [];        
      }
    },
    async getItemWarehouseTo() {
      const dso = {
        type: "list",
        selpro: "LG_PRO_4091010_TO_WH",
        para: [this.modelMaster.PARTNER_PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {      
        this.item_trans_to_wh = result;
      } else {      
        this.item_trans_to_wh = [];
      }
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
