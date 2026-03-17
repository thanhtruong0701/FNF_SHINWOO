<template>
  <v-container fluid class="px-0 pt-0">
    <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
        <v-text-field
          :label="$t('mold_id')"
          v-model="modelSearch.P_MOLD_ID"
          clearable
          :disabled="isProcessing"
          @keypress.enter="onSearchGridMaster"
          class="pr-2"
        ></v-text-field>
        <v-text-field
          :label="$t('customer')"
          v-model="modelSearch.P_CUSTOMER"
          clearable
          :disabled="isProcessing"
          @keypress.enter="onSearchGridMaster"
          class="pr-2"
        ></v-text-field>
        <v-text-field
          :label="$t('item')"
          v-model="modelSearch.P_ITEM"
          clearable
          :disabled="isProcessing"
          @keypress.enter="onSearchGridMaster"
          class="pr-2"
        ></v-text-field>
        <v-select
          :label="$t('mold_grade')"
          v-model="modelSearch.P_MOLD_GRADE"
          :items="itemMold_Grade"
          item-value="CODE"
          item-text="NAME"
          persistent-hint
          :disabled="isProcessing"
          dense
          hide-details
          class="pt-1"
        ></v-select>
          <v-btn
            icon
            tile
            :color="currentTheme"
            :disabled="isProcessing"
            @click="onSearchGridMaster"
            :loading="isProcessing"                    
          >
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
      </v-col>
    </v-row>    <v-row align="start" justify="center">
      <v-col cols="12" class="py-0">
        <DataGridView
          ref="grdMaster"
          :header="[
            {
              dataField: 'MOLD_CODE',
              caption: this.$t('mold_id'),
              allowEditing: false
            },
            {
              dataField: 'MOLD_NAME',
              caption: this.$t('mold_name'),
              allowEditing: false
            },
            {
              dataField: 'MOLD_STATUS',
              caption: this.$t('status'),
              allowEditing: false
            },
            {
              dataField: 'MANAGING_FATORY',
              caption: this.$t('managing_fatory'),
              allowEditing: false
            },
            {
              dataField: 'PRODUCING_FACTORY',
              caption: this.$t('producing_factory'),
              allowEditing: false
            },
            {
              dataField: 'PARTNER_ID',
              caption: this.$t('customer_id'),
              allowEditing: false
            },
            {
              dataField: 'PARTNER_NAME',
              caption: this.$t('customer_name'),
              allowEditing: false
            },
            {
              dataField: 'PROD_ITEM_CODE',
              caption: this.$t('prod_item_code'),
              allowEditing: false
            },
            {
              dataField: 'PROD_ITEM_NAME',
              caption: this.$t('prod_item_name'),
              allowEditing: false
            },
            {
              dataField: 'B_PARTNER_ITEM_NAME',
              caption: this.$t('b_partner_item_name'),
              allowEditing: false
            },
            {
              dataField: 'RD_MOLD_BASE_NO',
              caption: this.$t('mold_base'),
              allowEditing: false
            },               
            {
              dataField: 'RD_BASE_RECY_CI_NO',
              caption: this.$t('mold_base_recycle_ci_no'),
              allowEditing: false
            },
            {
              dataField: 'PROD_TOOL_LOCATION',
              caption: this.$t('tool_location'),
              allowEditing: false
            },
            {
              dataField: 'PROD_TOOL_LOC_DETAIL',
              caption: this.$t('tool_loc_detail'),
              allowEditing: false
            },
            {
              dataField: 'PROD_OLD_MOLD_ID',
              caption: this.$t('old_mold_id'),
              allowEditing: false
            },
            {
              dataField: 'DISCARD_DATE',
              caption: this.$t('discard_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'EXPORT_DOMESTIC_NM',
              caption: this.$t('export_domestic'),
              allowEditing: false
            },
            {
              dataField: 'BLUE_PRINT_ID',
              caption: this.$t('blue_print_id'),
              allowEditing: false
            },
            {
              dataField: 'BLUE_PRINT_ID_PAST',
              caption: this.$t('blue_print_id_past'),
              allowEditing: false
            },
            {
              dataField: 'BLUE_PRINT_NAME',
              caption: this.$t('blue_print_name'),
              allowEditing: false
            },
            {
              dataField: 'RD_BLUE_PRINT_NO',
              caption: this.$t('blue_print_no'),
              allowEditing: false
            },
            {
              dataField: 'RD_REV_CURRENT',
              caption: this.$t('revision_current'),
              allowEditing: false
            },
            {
              dataField: 'RD_REV_C_APPLY_DATE',
              caption: this.$t('revision_c_apply_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'RD_REV_NEWEST',
              caption: this.$t('revision_newest'),
              allowEditing: false
            },
            {
              dataField: 'RD_REV_N_DATE',
              caption: this.$t('revision_n_receive_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'TOOL_TAG',
              caption: this.$t('tool_tag'),
              allowEditing: false
            },
            {
              dataField: 'CPY',
              caption: this.$t('cpy'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
            },
            {
              dataField: 'CONTRACT_NO',
              caption: this.$t('contract_no'),
              allowEditing: false
            },
            {
              dataField: 'CAVITY_CODE',
              caption: this.$t('cavity_code'),
              allowEditing: false
            },
            {
              dataField: 'CAVITY_QTY',
              caption: this.$t('cavity_qty'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
            },
            {
              dataField: 'MOLD_SEQ',
              caption: this.$t('mold_seq'),
              allowEditing: false
            },
            {
              dataField: 'RD_DEV_APPROVE_DATE',
              caption: this.$t('development_approve_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'RD_APPROVE_ASSET_ID',
              caption: this.$t('approved_property_id'),
              allowEditing: false
            },
            {
              dataField: 'RD_SQUARE_ASSET_ID_1',
              caption: this.$t('spare_property_id_1'),
              allowEditing: false
            },
            {
              dataField: 'RD_SQUARE_ASSET_ID_2',
              caption: this.$t('spare_property_id_2'),
              allowEditing: false
            },
            {
              dataField: 'PO_NO',
              caption: this.$t('po_no'),
              allowEditing: false
            },
            {
              dataField: 'PO_DATE',
              caption: this.$t('po_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'DELIVERY_DATE',
              caption: this.$t('delivery_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'PPAP_SUBMIT_DATE',
              caption: this.$t('ppap_submit_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'PPAP_APPROVE_DATE',
              caption: this.$t('ppap_approve_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'RD_MOLD_SUPPLIER_NM',
              caption: this.$t('mold_supplier'),
              allowEditing: false
            },
            {
              dataField: 'PROD_WEIGHT_REAL',
              caption: this.$t('prod_weight_real'),
              allowEditing: false
            },
            {
              dataField: 'PROD_WEIGHT_QUOTATION',
              caption: this.$t('prod_weight_quotation'),
              allowEditing: false
            },
            {
              dataField: 'PROD_WEIGHT_GAP',
              caption: this.$t('prod_weight_gap'),
              allowEditing: false
            },
            {
              dataField: 'RAW_MAT',
              caption: this.$t('raw_mat'),
              allowEditing: false
            },
            {
              dataField: 'MACHINE_PERFORMANCE',
              caption: this.$t('machine_performance'),
              allowEditing: false
            },
            {
              dataField: 'RD_MACHINE_TYPE',
              caption: this.$t('machine_type'),
              allowEditing: false
            },
            {
              dataField: 'BAL_YN',
              caption: this.$t('bail_y_n'),
              allowEditing: false
            },
            {
              dataField: 'GUARANTEED_SHOT_2',
              caption: this.$t('guaranteed_shots'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
            },
            {
              dataField: 'GUARANTEE_SHOT',
              caption: this.$t('target_shots'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
            },
            {
              dataField: 'CURRENT_SHOT',
              caption: this.$t('current_shots'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
            },
            {
              dataField: 'REPEATED_MOLD_PRODUCE',
              caption: this.$t('repeated_mold_produce'),
              allowEditing: false
            },
            {
              dataField: 'REPEATED_MOLD_START',
              caption: this.$t('repeated_mold_start'),
              allowEditing: false
            },
            {
              dataField: 'MOLD_GRADE',
              caption: this.$t('mold_grade'),
              allowEditing: false
            },
            {
              dataField: 'PROD_SQUARE_MOLD_STATUS',
              caption: this.$t('spare_mold_status'),
              allowEditing: false
            },
            {
              dataField: 'PROD_ORDER_TYPE',
              caption: this.$t('order_type'),
              allowEditing: false
            },
            {
              dataField: 'ACCUMARATED_PROD_QTY',
              caption: this.$t('accumarated_prod_qty'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
            },
            {
              dataField: 'PROD_STANDARD_DATE',
              caption: this.$t('standard_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'PROD_FIRST_IN_PROD_DATE',
              caption: this.$t('1st_internal_prod_date'),
              allowEditing: false,
              dataType: 'date',
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: 'IMDS_NO',
              caption: this.$t('imds_no'),
              allowEditing: false
            },
            {
              dataField: 'QC_SAMPLE_LOCATION',
              caption: this.$t('sample_location'),
              allowEditing: false
            },
            {
              dataField: 'QC_TERMINATE_YN',
              caption: this.$t('terminate'),
              allowEditing: false
            },
            {
              dataField: 'REMARK',
              caption: this.$t(' remark'),
              allowEditing: false
            }
          ]"
          sel_procedure="LG_SEL_9550030_GRID"
          select_mode="Single"
          :auto_load="false"
          :max_height="heightGrid"
          :filter_paras="[
            this.modelSearch.P_MOLD_ID,
            this.modelSearch.P_CUSTOMER,
            this.modelSearch.P_ITEM,
            this.modelSearch.P_MOLD_GRADE
          ]"        
          @is_process="isProcessing = $event"
        />
      </v-col>
    </v-row>
  </v-container>
</template><script>
import { DxDateBox, DxCalendarOptions } from "devextreme-vue/date-box";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridTextField from "@/components/table/CellGridTextField";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";export default {
  layout: "default",
  middleware: "user",  components: {
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    DxDateBox,
    DxCalendarOptions,
    CellGridCheckbox,
    CellGridTextField,
    confirmDialog,
    "date-picker": DatePicker,
    UpdateFileImgdialog: () =>
      import("@/components/part/95/50/9550020_upload_img"),
    DataGridView
  },  data: () => ({
    dataList: [],
    modelSearch: {
      P_MOLD_ID: "",
      P_CUSTOMER: "",
      P_ITEM: "",
      P_MOLD_GRADE: ""
    },
    itemMold_Grade: [],
    dialog_os_order: false,   
    dataGrid:[],
  }),  computed: {
      
    heightGrid() {
        if( this.windowHeight >= 969)
        {
            return this.windowHeight * 0.8;
        }
        else
        {
            return this.windowHeight * 0.75;
        }
   
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightRight() {
      return this.formContainerHeight - 80
    }      },  mounted() {    
    this.InnitList();
  },  created() {},
  watch: {},  methods: {
    async InnitList() {
      const promises = [this.getMoldGrade()];
      await Promise.all(promises);
    },
  
    onSearchGridMaster() {
      this.$refs.grdMaster.loadData(); 
    },
    async getMoldGrade() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550030_MOLD_GRADE"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemMold_Grade = result;
        this.itemMold_Grade.unshift({
          CODE: "",
          NAME: "ALL"
        });
      } else {
        this.itemMold_Grade = [];
      }
    },
  }
};
</script><style scoped>
.fontSize {
  font-size: 14;
  color: red;
}.clsRequestQty :deep() input {
  text-align: right;
  padding-top: 5px;
}
.clsRequestQty2 :deep() input  {
  text-align: left;
  padding-top: 5px;
}
</style>
