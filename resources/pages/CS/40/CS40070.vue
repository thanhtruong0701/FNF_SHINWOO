<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row dense align="center" justify="center" ref="searchPanel">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="py-0">
                <v-row dense align="center">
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
                        :title="$t('do')"
                        :value="dashboard.NUMBER_DO"
                      />
                      <div class="mx-2"></div>
                      <BaseCardLabel
                        :title="$t('out')"
                        :value="dashboard.NUMBER_OUT"
                      />
                      <div class="mx-2"></div>
                      <BaseCardLabel
                        :title="$t('out_waiting')"
                        :value="dashboard.L_NUM_OF_WAITING"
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
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="fCompanyPK"
                      :lstData="lstCompany"
                      item-text="TEXT"
                      item-value="PK"
                     
                    />
                  </v-col>
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="fBizCenterPK"
                      :lstData="lstBiz"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <!-- DO No -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseInput :label="$t('do_no')" v-model="doNo" @keyPressEnter="search" />
                  </v-col>
                  <!-- Consignor -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseInput
                      :label="$t('consignor')"
                      v-model="consignor"
                      :clearable="false"
                      :readonly="_hasValue(consignor_pk)"
                    >
                    <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                    </template>
                    </BaseInput>
                  </v-col>
                  <!-- Origin -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('origin')"
                      v-model="origin"
                      :lstData="lstOrigin"
                      item-text="NAME"
                      item-value="CODE"
                      :text_all="$t('all')"
                    />
                  </v-col>
                  <!-- RO No -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseInput :label="$t('ro_no')" v-model="roNo" @keyPressEnter="search" />
                  </v-col>
                  <!-- RO Date From ~ To -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('do_date_from')"
                      v-model="doDateFrom"                                      
                    />
                  </v-col>
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('do_date_to')"
                      v-model="doDateTo"
                    />
                  </v-col>

                  <!-- Partner Type -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('partner_type')"
                      v-model="partnerType"
                      :lstData="lstPartnerType"
                      item-text="NAME"
                      item-value="CODE"
                      :text_all="$t('all')"
                    />
                  </v-col>
                  <!-- BL No -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseInput :label="$t('bl_no')" v-mode="blNo" @keyPressEnter="search" />
                  </v-col>
                  <!-- Incoming Plan Date From ~ To -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('ro_date_from')"
                      v-model="roDateFrom"
                  /></v-col>
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseDatePicker
                      :label="$t('ro_date_to')"
                      v-model="roDateTo"
                    />
                  </v-col>

                  <!-- Item -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseInput :label="$t('item')" v-model="item" @keyPressEnter="search" />
                  </v-col>
                  <!-- Slip Type -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('slip_type')"
                      v-model="slipType"
                      :lstData="lstOutType"
                      item-text="NAME"
                      item-value="CODE"
                      :text_all="$t('all')"
                    />
                  </v-col>

                  <!-- Slip Status -->
                  <v-col lg="3" cols="12" class="pt-2">
                    <BaseSelect
                      :label="$t('slip_status')"
                      v-model="slipStatus"
                      :lstData="lstStatus"
                      item-text="NAME"
                      item-value="CODE"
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
              sel_procedure="LG_SEL_CS40070_1"
              :filter_paras="[
                this.fCompanyPK,
                this.fBizCenterPK,
                this.doNo,
                this.consignor_pk,
                this.consignor,
                this.origin,
                this.roNo,
                this.doDateFrom,
                this.doDateTo,
                this.partnerType,
                this.blNo,
                this.roDateFrom,
                this.roDateTo,
                this.item,
                this.slipType,
                this.slipStatus,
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
    DetailDialog: () => import("@/pages/CS/40/CS40070_POP01"),
    PartnerDialog
  },

  data: () => ({
    fCompanyPK: "",
    fBizCenterPK: "",
    doNo: "",
    consignor_pk: "",
    consignor: "",
    origin: "",
    roNo: "",
    doDateFrom: "",
    doDateTo: "",
    partnerType: "",
    blNo: "",
    roDateFrom: "",
    roDateTo: "",
    item: "",
    slipType: "",
    slipStatus: "",

    lstCompany: [],
    lstBiz: [],
    lstPartnerType: [],
    lstOutType: [],
    lstStatus: [],
    lstOrigin: [],

    objClick: "",

    dashboard: {
      TODAY: null,
      NUMBER_DO: null,
      NUMBER_OUT: null,
      L_NUM_OF_WAITING: null,
    },
  }),

  created() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      //const height = this.$refs.searchPanel ? this.$refs.searchPanel.clientHeight : 0
      return this.formContainerHeight - 300;
    },
    cwCommonParam() {
        return {...this.$store.getters["auth/cwCommonParam"]}
      },
    headers() {
      return [
        {
          caption: this.$t("ro_infomation"),
          alignment: "center",
          columns: [
            { dataField: "SEQ", caption: this.$t("seq") },
            {
              dataField: "PARTNER_ID",
              caption: this.$t("partner_id"),
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name"),
            },
            { dataField: "RO_NO", caption: this.$t("ro_no") },
            { dataField: "DO_NO", caption: this.$t("do_no"), width: 350 },
            { dataField: "TRUCK_NO", caption: this.$t("truck_no") },
            {
              dataField: "RO_DATE2",
              caption: this.$t("ro_date")
            },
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
              caption: this.$t("lot_no"),
            },
            { dataField: "RO_W_COUNT", caption: this.$t("ro_w_count") , formatFloat: this.cwCommonParam.CW_F_NUM1},
          ],
        },
        {
          caption: this.$t("do_quantity"),
          alignment: "center",
          columns: [
            {
              dataField: "DO_WEIGHT_UNIT",
              caption: this.$t("do_weight_unit"),
              formatFloat: this.cwCommonParam.CW_F_NUM1
            },
            { dataField: "DO_QTY", caption: this.$t("do_qty"), formatFloat: this.cwCommonParam.CW_F_NUM2 },
            {
              dataField: "DO_TOTAL_WEIGHT",
              caption: this.$t("do_total_weight"),
              formatFloat: this.cwCommonParam.CW_F_NUM3
            },
            
          ],
        },
         {
          caption: this.$t("out_waiting_quantity"),
          alignment: "center",
          columns: [
             {
              dataField: "OUT_WAITING_WEIGHT_UNIT",
              caption: this.$t("out_waiting_weight_unit"),
              formatFloat: this.cwCommonParam.CW_F_NUM1
            },
            {
              dataField: "OUT_WAITING_QTY",
              caption: this.$t("out_waiting_qty"),
              formatFloat: this.cwCommonParam.CW_F_NUM2
            },
            {
              dataField: "OUT_WAITING_TOTAL_WEIGHT",
              caption: this.$t("out_waiting_total_weight"),
              formatFloat: this.cwCommonParam.CW_F_NUM3
            },
           
          ],
        },
        {
          caption: this.$t("out_quantity"),
          alignment: "center",
          columns: [
            {
              dataField: "OUT_WEIGHT_UNIT",
              caption: this.$t("out_weight_unit"),
              formatFloat: this.cwCommonParam.CW_F_NUM1
            },
            { dataField: "OUT_QTY", caption: this.$t("out_qty"),
              formatFloat: this.cwCommonParam.CW_F_NUM2
             },
            {
              dataField: "OUT_TOTAL_WEIGHT",
              caption: this.$t("out_total_weight"),
              formatFloat: this.cwCommonParam.CW_F_NUM3
            },
            
          ],
        }
       
      ];
    },
  },

  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
  },

  mounted() {
    this.dashboardLoad();
    this.loadCommentCode();
  },
  methods: {
    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "LG_SEL_CS40070_0",

        para: [this.dashboard.TODAY],
        elname: ["_rowstatus", "NUMBER_DO", "NUMBER_OUT", "L_NUM_OF_WAITING"],
        data: this.dashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.dashboard.NUMBER_DO = row.NUMBER_DO;
        this.dashboard.NUMBER_OUT = row.NUMBER_OUT;
        this.dashboard.L_NUM_OF_WAITING = row.L_NUM_OF_WAITING;
      }
    },
    async loadCommentCode() {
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
        ["CODC0010", "LGCM0210", "CS0002", "CS0004"],
        this.fCompanyPK
      );
      this.lstPartnerType = lstCommoncode[0];
      this.lstOrigin = lstCommoncode[1];
      this.lstOutType = lstCommoncode[2];
      this.lstStatus = lstCommoncode[3];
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

        let p_param = [ this.fCompanyPK,
                this.fBizCenterPK,
                this.doNo,
                this.consignor_pk,
                this.consignor,
                this.origin,
                this.roNo,
                this.doDateFrom,
                this.doDateTo,
                this.partnerType,
                this.blNo,
                this.roDateFrom,
                this.roDateTo,
                this.item,
                this.slipType,
                this.slipStatus,
                       ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];
        let report_name_ext = "pdf";


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/40/rpt_CS40070_01.xlsx"; 
            report_name = "rpt_CS40070_01." + report_name_ext; 

   
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:T3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.fBizCenterPK]  },//header
                  { range: "A6:T7", proc: "CW_RPT_CS40070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 11, proc: "CW_RPT_CS40070_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],  subStyle: { font : {   bold: true   } }       ,        
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext   } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },
  },
};
</script>
