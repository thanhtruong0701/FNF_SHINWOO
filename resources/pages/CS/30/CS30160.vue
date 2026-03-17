<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row dense align="center" justify="center" ref="searchPanel">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="py-0">
                <v-row dense align="center" justify="space-between">
                  <!-- Dashboard -->
                  <v-col cols="12">
                    <div class="d-flex align-center justify-space-between">
                      <BaseCardLabel :title="$t('today')">
                        <template v-slot:append>
                          <BaseDatePicker
                            v-model="dashboard.TODAY"
                            default
                            readonly
                          >
                          </BaseDatePicker>
                        </template>
                      </BaseCardLabel>
                      <div class="mx-2"></div>
                      <BaseCardLabel
                        :title="$t('incoming_result')"
                        :value="dashboard.INCOME_RESULT"
                      />
                      <div class="mx-2"></div>
                      <BaseCardLabel
                        :title="$t('incoming_waiting')"
                        :value="dashboard.INCOME_WAITING"
                      />
                    </div>
                  </v-col>
                  <!-- Buttons -->
                  <v-col cols="12">
                    <div class="d-flex justify-end">
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        :disabled="isProcessing"
                        @onclick="search"
                      />
                      <BaseButton
                        icon_type="print"
                        :btn_text="$t('print')"
                        :disabled="isProcessing"
                        @onclick="print"
                      />
                    </div>
                  </v-col>
                  <!-- RO No -->
                  <v-col lg="3" cols="12">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="fCompanyPK"
                      :lstData="lstCompany"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <v-col lg="3" cols="12">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="fBizCenterPK"
                      :lstData="lstBiz"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <v-col lg="3" cols="12">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('ro_no')"
                      v-model="roNo"
                      @keypress.enter="search"
                    ></v-text-field>
                  </v-col>
                  <!-- Consignor -->
                  <v-col lg="3" cols="12">
                    <v-text-field
                      dense
                      hide-details
                      :label="$t('consignor')"
                      v-model="consignor"
                      @keypress.enter="search"                      
                      :readonly="_hasValue(consignor_pk)"
                    >
                    <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                    </template>
                    </v-text-field>
                  </v-col>
                  
                  <!-- RO Date From ~ To -->
                  <v-col lg="2" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('ro_date_from')"
                      v-model="roDateFrom"
                      start
                  /></v-col>
                  <v-col lg="2" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('ro_date_to')"
                      v-model="roDateTo"
                      default
                    />
                  </v-col>
                  <!-- Partner Type -->
                  <v-col lg="2" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('partner_type')"
                      v-model="partnerType"
                      :lstData="lstPartnerType"
                      item-value="CODE"
                      item-text="NAME"  
                      :text_all="$t('all')"                   
                    />
                  </v-col>
                  <!-- Origin -->
                  <v-col lg="2" cols="12">
                    <BaseSelect
                      :label="$t('origin')"
                      v-model="origin"
                      :lstData="lstOrigin"
                      item-value="CODE"
                      item-text="NAME"
                      :text_all="$t('all')"
                    />
                  </v-col>
                  <!-- BL No -->
                  <v-col lg="4" cols="12" class="pt-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('bl_no')"
                      v-model="blNo"
                      @keypress.enter="search"
                    ></v-text-field>
                  </v-col>
                  <!-- Incoming Plan Date From ~ To -->
                  <v-col lg="2" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('plan_date_from')"
                      v-model="planDateFrom"
                      start
                    />
                  </v-col>
                  <v-col lg="2" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('plan_date_to')"
                      v-model="planDateTo"
                      default
                    />
                  </v-col>
                  <!-- Item -->
                  <v-col lg="4" cols="12" class="pt-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('item')"
                      v-model="item"
                      @keypress.enter="search"
                    ></v-text-field>
                  </v-col>
                  <!-- Slip Type -->
                  <v-col lg="4" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('slip_type')"
                      v-model="slipType"
                      :lstData="lstIncomingType"
                      item-value="CODE"
                      item-text="NAME"
                      :text_all="$t('all')"
                    />
                  </v-col>
                  <!-- Remark -->
                  <v-col lg="4" cols="12" class="pt-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('remark')"
                      v-model="remark"
                      @keypress.enter="search"
                    ></v-text-field>
                  </v-col>
                  <!-- Truck/Container -->
                  <v-col lg="4" cols="12" class="pt-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('truck_container')"
                      v-model="truckContainer"
                      @keypress.enter="search"
                    ></v-text-field>
                  </v-col>
                  <!-- Slip Status -->
                  <v-col lg="4" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('slip_status')"
                      v-model="slipStatus"
                      :lstData="lstIncomingStatus"
                      item-value="CODE"
                      item-text="NAME"
                      :text_all="$t('all')"
                    />
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Data Table -->
        <v-row dense align="center" justify="center">
          <v-col cols="12" class="">
            <DataGridView
              ref="dataGrid"
              :header="headers"
              sel_procedure="LG_SEL_CS30160_1"
              :filter_paras="[
                fCompanyPK,
                fBizCenterPK,
                roNo,
                consignor_pk,
                consignor,
                origin,
                roDateFrom,
                roDateTo,
                partnerType,
                blNo,
                planDateFrom,
                planDateTo,
                item,
                slipType,
                slipStatus,
                truckContainer,
                remark,
              ]"
              :max_height="limitHeight"
              @is_process="isProcessing = $event"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <detail-dialog ref="detailDialog" />
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
  </v-container>
</template>

<script>
 import PartnerDialog from '@/components/dialog/CWPartnerDialog';
export default {
  layout: "default",
  middleware: "user",

  components: {
    DetailDialog: () => import("@/pages/CS/30/CS30160_POP01"),
    PartnerDialog
  },

  data: () => ({
    dashboard: {
      TODAY: null,
      INCOME_RESULT: 0,
      INCOME_WAITING: 0,
    },
    fCompanyPK: "",
    fBizCenterPK: "",
    roNo: "",
    consignor_pk: "",
    consignor: "",
    origin: "",
    roDateFrom: "",
    roDateTo: "",
    partnerType: "",
    blNo: "",
    planDateFrom: "",
    planDateTo: "",
    item: "",
    slipType: "",
    remark: "",
    truckContainer: "",
    slipStatus: "",
    lstPartnerType: [],
    lstOrigin: [],

    lstIncomingType: [],
    lstIncomingStatus: [],
    lstStatus: [],
    lstStorageType: [],

    lstCompany: [],
    lstBiz: [],

    objClick: ""
  }),

  created() {},

  mounted() {
    this.dashboardLoad();
    this.loadCommonCode();
  },

  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    limitHeight() {
      //const height = this.$refs.searchPanel ? this.$refs.searchPanel.clientHeight : 0
      return this.formContainerHeight - 300;
    },
    headers() {
      return [
        {
          caption: this.$t("ro_infomation"),
          alignment: "center",
          columns: [
            {
              dataField: "PARTNER_ID",
              caption: this.$t("consignor_code"),
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("consignor_name"),
            },
            { dataField: "RO_NO", caption: this.$t("ro_no") },
            {
              dataField: "RO_DATE2",
              caption: this.$t("ro_date"),             
            },
            { dataField: "TRUCK_NO", caption: this.$t("truck_no") },
            {
              dataField: "INCOMING_TYPE",
              caption: this.$t("incoming_type"),
            },
            { dataField: "BL_NO", caption: this.$t("bl_no") },
            { dataField: "CN_NO", caption: this.$t("cn_no") },
            { dataField: "SEAL", caption: this.$t("seal") },
            { dataField: "ORIGIN", caption: this.$t("origin") },
            { dataField: "GRP_NM", caption: this.$t("category") },
            { dataField: "ITEM_CODE", caption: this.$t("item_code") },
            { dataField: "ITEM_NAME", caption: this.$t("item_name") },
            { dataField: "UOM", caption: this.$t("unit") },
            { dataField: "P_SIZE", caption: this.$t("size") },
            {
              dataField: "LOT_NO",
              caption: this.$t("serial_lot_no"),
            },
            { dataField: "W_COUNT", caption: this.$t("w_count"), formatFloat: this.cwCommonParam.CW_F_NUM1 },
          ],
        },
        {
          caption: this.$t("ro_quantity"),
          alignment: "center",
          columns: [
            { dataField: "QTY", caption: this.$t("count"), formatFloat: this.cwCommonParam.CW_F_NUM2 },
            { dataField: "TOTAL_WEIGHT", caption: this.$t("quantity"), formatFloat: this.cwCommonParam.CW_F_NUM3 },
            { dataField: "PALLET_COUNT", caption: this.$t("pallet_count"), formatFloat: 0},
          ],
        },
        {
          caption: this.$t("incoming_quantity"),
          alignment: "center",
          columns: [
            { dataField: "QTY_INCOME", caption: this.$t("count"), formatFloat: this.cwCommonParam.CW_F_NUM2 },
            {
              dataField: "TOTAL_WEIGHT_INCOME",
              caption: this.$t("quantity"),
              formatFloat: this.cwCommonParam.CW_F_NUM3
            },
          ],
        },
        {
          caption: this.$t("incoming_waiting_quantity"),
          alignment: "center",
          columns: [
            { dataField: "QTY_PROCESSING", caption: this.$t("count"), formatFloat: this.cwCommonParam.CW_F_NUM2 },
            {
              dataField: "TOTAL_WEIGHT_PROCESSING",
              caption: this.$t("quantity"),
              formatFloat: this.cwCommonParam.CW_F_NUM3
            },
          ],
        },
        {
          caption: this.$t("additional_service"),
          alignment: "center",
          columns: [
            {
              dataField: "MEASURE_WEIGHT",
              caption: this.$t("measure_weight"),
            },
            {
              dataField: "LABEL_ISSUE_YN",
              caption: this.$t("sticker_label_issue"),
            },
            {
              dataField: "STICK_YN",
              caption: this.$t("sticker_stick"),
            },
          ],
        },
        {
          caption: "",
          alignment: "center",
          columns: [
            { dataField: "DESCRIPTION", caption: this.$t("remark") },
          ],
        },
      ];
    },
  },


  methods: {
    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "LG_SEL_CS30160_0",

        para: [this.dashboard.TODAY],
        elname: [
          "_rowstatus",
          "INCOME_RESULT",
          "INCOME_WAITING",
          "L_NUM_OF_PICKING",
          "L_NUM_OF_COMPLETE",
        ],
        data: this.dashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.dashboard.INCOME_RESULT = row.INCOME_RESULT;
        this.dashboard.INCOME_WAITING = row.INCOME_WAITING;
      }
    },
    async loadCommonCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.fCompanyPK = this.user.TCO_COMPANY_PK;
      if (!this.fCompanyPK) {
        if (this.lstCompany.length > 0) {
          this.fCompanyPK = this.lstCompany[0].PK;
        }
      }

      let lstCommoncode = await this._getCommonCode2(
        ["CODC0010", "LGCM0210", "CS0002", "CS0001", "CS0004", "LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.lstPartnerType = lstCommoncode[0];
      this.lstOrigin = lstCommoncode[1];
      this.lstIncomingType = lstCommoncode[2];
      this.lstIncomingStatus = lstCommoncode[3];
      this.lstStatus = lstCommoncode[4];
      this.lstStorageType = lstCommoncode[5];
    },

     async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },


    search() {
      this.$refs.dataGrid.loadData();
    },
    print() {      
      this.onReport();         
    },

     onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01':          
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.consignor_pk = item.PK;        
          this.consignor = item.PARTNER_ID+" - "+item.PARTNER_NAME;                 
        }       
      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.consignor_pk = "";
          this.consignor = "";        
        break;
      }  
       
    },

 
    async onReport() {   
        if (!this._hasValue(this.consignor_pk))
           {
             this.showNotification("danger",this.$t("please_select_one_consignor"),"",4000);
             return;
           }     
        let p_param = [
                this.fCompanyPK,
                this.fBizCenterPK, 
                this.roNo,
                this.consignor_pk,
                this.consignor,
                this.origin,
                this.roDateFrom,
                this.roDateTo,
                this.partnerType,
                this.blNo,
                this.planDateFrom,
                this.planDateTo,
                this.item,
                this.slipType,
                this.slipStatus,
                this.truckContainer,
                this.remark 
              ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];
        let report_name_ext = "pdf";


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/30/rpt_CS30160_01.xlsx"; 
            report_name = "rpt_CS30160_01." + report_name_ext; 

   
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:T3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.fBizCenterPK]  },//header
                  { range: "A6:T7", proc: "CW_RPT_CS30160_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 11, proc: "CW_RPT_CS30160_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],  subStyle: { font : {   bold: true   } }       ,        
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification("danger",this.$t("please_select_report"),"",4000);
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext   } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {          
          this.showNotification("danger",this.$t("fail_to_export_report"),"",4000);
        }

      },
  },
};
</script>
