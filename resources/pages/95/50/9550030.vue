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
    </v-row>

    <v-row align="start" justify="center">
      <v-col cols="10" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DataGridView
            ref="grdMaster"
            :header="[
              {
                dataField: 'MOLD_CODE',
                caption: this.$t('mold_id'),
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
            @cellClick="OncellClickgrdMaster"
          />
        </v-card>
      </v-col>
      <v-col cols="2" class="py-0">
        <v-card outlined tile v-resize="onResize" :max-height="limitHeightRight" style="overflow-y: scroll;">
          <v-container fluid class="pt-0">
            <v-text-field dense hide-details
              v-for="(item, index) in headerDetail"
              :key="index"           
              :label="item.NAME"                                                                     
              v-model="item.DATAFIELD"
              placeholder=" "
              readonly                       
              :type="item.TYPE"   
              class="pt-2"                                                                  
            ></v-text-field> 
          </v-container>
        </v-card>
      </v-col> 
    </v-row>
  <!--  <v-dialog v-model="dialog_os_order" max-width="250">                         
                <v-card outlined tile v-resize="onResize">
              <v-card-title class="headline primary-gradient white--text py-2"
                    >  
                    <v-spacer></v-spacer>
                    <v-icon dark @click="dialog_os_order = false"
                      >mdi-close-thick</v-icon
                    >
                  </v-card-title>
                  <v-container fluid class="pt-0">
                    <v-row
                      align="center"
                      justify="space-between"
                      no-gutters
                      class="pt-2"
                    >
                    <v-col cols="6">
                       <v-text-field 
                       dense
                       hide-details
                       persistent-hint
                      v-for="(item, index) in headerDetail"
                      :key="index"           
                      :label="item.NAME"                                                                     
                      reverse-transition="fade-transition"
                      transition="fade-transition"  
                      v-model="item.DATAFIELD"
                      class="pt-2"                                     
                    ></v-text-field >  
                    </v-col>          
                    </v-row>
                  </v-container>
                </v-card>
              </v-dialog> -->
  </v-container>
</template>

<script>
import { DxDateBox, DxCalendarOptions } from "devextreme-vue/date-box";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridTextField from "@/components/table/CellGridTextField";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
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
  },

  data: () => ({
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
    headerDetail:[]
  }),

  computed: {
      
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
    }    

  },

  mounted() {    
    this.InnitList();
    this.onTitleText()
  },

  created() {},
  watch: {},

  methods: {
   OncellClickgrdMaster(e)
   {            
     setTimeout(() => {                      
        let i=0    
    		this.headerDetail[i++].DATAFIELD = e.data.MOLD_CODE       
        this.headerDetail[i++].DATAFIELD = e.data.MOLD_NAME
        this.headerDetail[i++].DATAFIELD = e.data.PROD_TOOL_LOCATION
        this.headerDetail[i++].DATAFIELD = e.data.PROD_TOOL_LOC_DETAIL
        this.headerDetail[i++].DATAFIELD = e.data.PROD_OLD_MOLD_ID
        this.headerDetail[i++].DATAFIELD = e.data.DISCARD_DATE
        this.headerDetail[i++].DATAFIELD = e.data.EXPORT_DOMESTIC_NM
        this.headerDetail[i++].DATAFIELD = e.data.BLUE_PRINT_ID
        this.headerDetail[i++].DATAFIELD = e.data.BLUE_PRINT_ID_PAST
        this.headerDetail[i++].DATAFIELD = e.data.BLUE_PRINT_NAME
        this.headerDetail[i++].DATAFIELD = e.data.RD_BLUE_PRINT_NO
        this.headerDetail[i++].DATAFIELD = e.data.RD_REV_CURRENT
        this.headerDetail[i++].DATAFIELD = e.data.RD_REV_C_APPLY_DATE
        this.headerDetail[i++].DATAFIELD = e.data.RD_REV_NEWEST
        this.headerDetail[i++].DATAFIELD = e.data.RD_REV_N_DATE
        this.headerDetail[i++].DATAFIELD = e.data.TOOL_TAG
        this.headerDetail[i++].DATAFIELD = this._formatNumber(e.data.CPY) 
        this.headerDetail[i++].DATAFIELD = e.data.CONTRACT_NO
        this.headerDetail[i++].DATAFIELD = e.data.CAVITY_CODE
        this.headerDetail[i++].DATAFIELD = this._formatNumber(e.data.CAVITY_QTY) 
        this.headerDetail[i++].DATAFIELD = e.data.MOLD_SEQ
        this.headerDetail[i++].DATAFIELD = e.data.RD_DEV_APPROVE_DATE
        this.headerDetail[i++].DATAFIELD = e.data.RD_APPROVE_ASSET_ID
        this.headerDetail[i++].DATAFIELD = e.data.RD_SQUARE_ASSET_ID_1
        this.headerDetail[i++].DATAFIELD = e.data.RD_SQUARE_ASSET_ID_2
        this.headerDetail[i++].DATAFIELD = e.data.PO_NO
        this.headerDetail[i++].DATAFIELD = e.data.PO_DATE
        this.headerDetail[i++].DATAFIELD = e.data.DELIVERY_DATE
        this.headerDetail[i++].DATAFIELD = e.data.PPAP_SUBMIT_DATE
        this.headerDetail[i++].DATAFIELD = e.data.PPAP_APPROVE_DATE
        this.headerDetail[i++].DATAFIELD = e.data.RD_MOLD_SUPPLIER_NM
        this.headerDetail[i++].DATAFIELD = e.data.PROD_WEIGHT_REAL
        this.headerDetail[i++].DATAFIELD = e.data.PROD_WEIGHT_QUOTATION
        this.headerDetail[i++].DATAFIELD =  e.data.PROD_WEIGHT_GAP
        this.headerDetail[i++].DATAFIELD = e.data.RAW_MAT
        this.headerDetail[i++].DATAFIELD = e.data.MACHINE_PERFORMANCE
        this.headerDetail[i++].DATAFIELD = e.data.RD_MACHINE_TYPE
        this.headerDetail[i++].DATAFIELD = e.data.BAL_YN
        this.headerDetail[i++].DATAFIELD = this._formatNumber(e.data.GUARANTEED_SHOT_2) 
        this.headerDetail[i++].DATAFIELD = this._formatNumber(e.data.GUARANTEE_SHOT) 
        this.headerDetail[i++].DATAFIELD = this._formatNumber(e.data.CURRENT_SHOT) 
        this.headerDetail[i++].DATAFIELD = e.data.REPEATED_MOLD_PRODUCE
        this.headerDetail[i++].DATAFIELD = e.data.REPEATED_MOLD_START
        this.headerDetail[i++].DATAFIELD = e.data.MOLD_GRADE
        this.headerDetail[i++].DATAFIELD = e.data.PROD_SQUARE_MOLD_STATUS
        this.headerDetail[i++].DATAFIELD = e.data.PROD_ORDER_TYPE
        this.headerDetail[i++].DATAFIELD = this._formatNumber(e.data.ACCUMARATED_PROD_QTY) 
        this.headerDetail[i++].DATAFIELD = e.data.PROD_STANDARD_DATE
        this.headerDetail[i++].DATAFIELD = e.data.PROD_FIRST_IN_PROD_DATE
        this.headerDetail[i++].DATAFIELD = e.data.IMDS_NO
        this.headerDetail[i++].DATAFIELD = e.data.QC_SAMPLE_LOCATION
        this.headerDetail[i++].DATAFIELD = e.data.QC_TERMINATE_YN
        this.headerDetail[i++].DATAFIELD = e.data.REMARK 
     },200) 

       /* this.headerDetail[0].DATAFIELD = e.data.MOLD_CODE       
        this.headerDetail[1].DATAFIELD = e.data.MOLD_NAME        
        this.headerDetail[2].DATAFIELD = e.data.PROD_OLD_MOLD_ID
        this.headerDetail[3].DATAFIELD = e.data.DISCARD_DATE
        this.headerDetail[4].DATAFIELD = e.data.EXPORT_DOMESTIC_NM
        this.headerDetail[5].DATAFIELD = e.data.BLUE_PRINT_ID
        this.headerDetail[6].DATAFIELD = e.data.BLUE_PRINT_ID_PAST
        this.headerDetail[7].DATAFIELD = e.data.BLUE_PRINT_NAME
        this.headerDetail[8].DATAFIELD = e.data.RD_BLUE_PRINT_NO
        this.headerDetail[9].DATAFIELD = e.data.RD_REV_CURRENT
        this.headerDetail[10].DATAFIELD = e.data.RD_REV_C_APPLY_DATE
        this.headerDetail[11].DATAFIELD = e.data.RD_REV_NEWEST
        this.headerDetail[12].DATAFIELD = e.data.RD_REV_N_DATE
        this.headerDetail[13].DATAFIELD = e.data.TOOL_TAG
        this.headerDetail[14].DATAFIELD = this._formatNumber(e.data.CPY) 
        this.headerDetail[15].DATAFIELD = e.data.CONTRACT_NO
        this.headerDetail[16].DATAFIELD = e.data.CAVITY_CODE
        this.headerDetail[17].DATAFIELD = this._formatNumber(e.data.CAVITY_QTY) 
        this.headerDetail[18].DATAFIELD = e.data.MOLD_SEQ
        this.headerDetail[19].DATAFIELD = e.data.RD_DEV_APPROVE_DATE
        this.headerDetail[20].DATAFIELD = e.data.RD_APPROVE_ASSET_ID
        this.headerDetail[21].DATAFIELD = e.data.RD_SQUARE_ASSET_ID_1
        this.headerDetail[22].DATAFIELD = e.data.RD_SQUARE_ASSET_ID_2
        this.headerDetail[23].DATAFIELD = e.data.PO_NO
        this.headerDetail[24].DATAFIELD = e.data.PO_DATE
        this.headerDetail[25].DATAFIELD = e.data.DELIVERY_DATE
        this.headerDetail[26].DATAFIELD = e.data.PPAP_SUBMIT_DATE
        this.headerDetail[27].DATAFIELD = e.data.PPAP_APPROVE_DATE
        this.headerDetail[28].DATAFIELD = e.data.RD_MOLD_SUPPLIER_NM
        this.headerDetail[29].DATAFIELD = e.data.PROD_WEIGHT_REAL
        this.headerDetail[30].DATAFIELD = e.data.PROD_WEIGHT_QUOTATION
        this.headerDetail[31].DATAFIELD =  e.data.PROD_WEIGHT_GAP
        this.headerDetail[32].DATAFIELD = e.data.RAW_MAT
        this.headerDetail[33].DATAFIELD = e.data.MACHINE_PERFORMANCE
        this.headerDetail[34].DATAFIELD = e.data.RD_MACHINE_TYPE
        this.headerDetail[35].DATAFIELD = e.data.BAL_YN
        this.headerDetail[36].DATAFIELD = this._formatNumber(e.data.GUARANTEED_SHOT_2) 
        this.headerDetail[37].DATAFIELD = this._formatNumber(e.data.GUARANTEE_SHOT) 
        this.headerDetail[38].DATAFIELD = this._formatNumber(e.data.CURRENT_SHOT) 
        this.headerDetail[39].DATAFIELD = e.data.REPEATED_MOLD_PRODUCE
        this.headerDetail[40].DATAFIELD = e.data.REPEATED_MOLD_START
        this.headerDetail[41].DATAFIELD = e.data.MOLD_GRADE
        this.headerDetail[42].DATAFIELD = e.data.PROD_SQUARE_MOLD_STATUS
        this.headerDetail[43].DATAFIELD = e.data.PROD_ORDER_TYPE
        this.headerDetail[44].DATAFIELD = this._formatNumber(e.data.ACCUMARATED_PROD_QTY) 
        this.headerDetail[45].DATAFIELD = e.data.PROD_STANDARD_DATE
        this.headerDetail[46].DATAFIELD = e.data.PROD_FIRST_IN_PROD_DATE
        this.headerDetail[47].DATAFIELD = e.data.IMDS_NO
        this.headerDetail[48].DATAFIELD = e.data.QC_SAMPLE_LOCATION
        this.headerDetail[49].DATAFIELD = e.data.QC_TERMINATE_YN
        this.headerDetail[50].DATAFIELD = e.data.REMARK*/
     
   } ,  
    async InnitList() {
      const promises = [this.getMoldGrade()];
      await Promise.all(promises);
    },
  
   
    onSearchGridMaster() {
      this.$refs.grdMaster.loadData(); 
      this.onTitleText()           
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
    onTitleText()
    {
      let i = -1
      this.headerDetail = 
     [
            {
                CODE:i++,
                NAME:this.$t("mold_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''
            },
            {
                CODE:i++,
                NAME:this.$t("mold_name"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''
            },
            {
                CODE:i++,
                NAME:this.$t("tool_location"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''
            },
            {
                CODE:i++,
                NAME:this.$t("tool_loc_detail"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''
            },
            {
                CODE:i++,
                NAME:this.$t("old_mold_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("discard_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("export_domestic"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("blue_print_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("blue_print_id_past"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("blue_print_name"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("blue_print_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("revision_current"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("revision_c_apply_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("revision_newest"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("revision_n_receive_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("tool_tag"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("cpy"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("contract_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("cavity_code"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("cavity_qty"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("mold_seq"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:''

            },
            {
                CODE:i++,
                NAME:this.$t("development_approve_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("approved_property_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("spare_property_id_1"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("spare_property_id_2"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("po_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("po_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("delivery_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("ppap_submit_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("ppap_approve_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("mold_supplier"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("prod_weight_real"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("prod_weight_quotation"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("prod_weight_gap"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("raw_mat"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("machine_performance"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("machine_type"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:i++,
                NAME:this.$t("bail_y_n"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:i++,
                NAME:this.$t("guaranteed_shots"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("target_shots"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("current_shots"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("repeated_mold_produce"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:i++,
                NAME:this.$t("repeated_mold_start"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("mold_grade"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("spare_mold_status"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("order_type"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("accumarated_prod_qty"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:i++,
                NAME:this.$t("standard_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("1st_internal_prod_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:i++,
                NAME:this.$t("imds_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("sample_location"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("terminate"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:i++,
                NAME:this.$t("remark"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        

        ]
      /* this.headerDetail = 
     [
            {
                CODE:'1',
                NAME:this.$t("mold_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''
            },
            {
                CODE:'2',
                NAME:this.$t("mold_name"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''
            },
            {
                CODE:'3',
                NAME:this.$t("old_mold_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'4',
                NAME:this.$t("discard_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'5',
                NAME:this.$t("export_domestic"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'6',
                NAME:this.$t("blue_print_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'7',
                NAME:this.$t("blue_print_id_past"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'8',
                NAME:this.$t("blue_print_name"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'9',
                NAME:this.$t("blue_print_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'10',
                NAME:this.$t("revision_current"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'11',
                NAME:this.$t("revision_c_apply_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'12',
                NAME:this.$t("revision_newest"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'13',
                NAME:this.$t("revision_n_receive_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'14',
                NAME:this.$t("tool_tag"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'15',
                NAME:this.$t("cpy"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'16',
                NAME:this.$t("contract_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'17',
                NAME:this.$t("cavity_code"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'18',
                NAME:this.$t("cavity_qty"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'19',
                NAME:this.$t("mold_seq"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:''

            },
            {
                CODE:'20',
                NAME:this.$t("development_approve_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'21',
                NAME:this.$t("approved_property_id"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'22',
                NAME:this.$t("spare_property_id_1"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'23',
                NAME:this.$t("spare_property_id_2"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'24',
                NAME:this.$t("po_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'25',
                NAME:this.$t("po_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'26',
                NAME:this.$t("delivery_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'27',
                NAME:this.$t("ppap_submit_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'28',
                NAME:this.$t("ppap_approve_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'29',
                NAME:this.$t("mold_supplier"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'30',
                NAME:this.$t("prod_weight_real"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'31',
                NAME:this.$t("prod_weight_quotation"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'32',
                NAME:this.$t("prod_weight_gap"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'33',
                NAME:this.$t("raw_mat"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'34',
                NAME:this.$t("machine_performance"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'35',
                NAME:this.$t("machine_type"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:'36',
                NAME:this.$t("bail_y_n"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:'37',
                NAME:this.$t("guaranteed_shots"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'38',
                NAME:this.$t("target_shots"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'39',
                NAME:this.$t("current_shots"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'40',
                NAME:this.$t("repeated_mold_produce"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:'41',
                NAME:this.$t("repeated_mold_start"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'42',
                NAME:this.$t("mold_grade"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'43',
                NAME:this.$t("spare_mold_status"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'44',
                NAME:this.$t("order_type"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'45',
                NAME:this.$t("accumarated_prod_qty"),
                DATAFIELD:''
                ,REVERSE:true
                ,CLASSNAME:'clsRequestQty'
                ,TYPE:'tel'


            },
            {
                CODE:'46',
                NAME:this.$t("standard_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'47',
                NAME:this.$t("1st_internal_prod_date"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''

            },
            {
                CODE:'48',
                NAME:this.$t("imds_no"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'49',
                NAME:this.$t("sample_location"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'50',
                NAME:this.$t("terminate"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            },
            {
                CODE:'51',
                NAME:this.$t("remark"),
                DATAFIELD:''
                ,REVERSE:false
                ,CLASSNAME:'clsRequestQty2'
                ,TYPE:''


            }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        

        ]*/
    }    
  }
};
</script>

<style scoped>
.fontSize {
  font-size: 14;
  color: red;
}

.clsRequestQty :deep() input {
  text-align: right;
  padding-top: 5px;
}
.clsRequestQty2 :deep() input  {
  text-align: left;
  padding-top: 5px;
}
</style>
