<template>
  <DefaultLayout ref="masterLayout" @onHideDetail="riClose">
    <template v-slot:dashboard>
      <Col16Layout offset-lg="1">
        <BaseCardLabel :title="$t('today')">
          <template v-slot:append>
            <BaseDatePicker v-model="datadashboard.TODAY" default>
            </BaseDatePicker>
          </template>
        </BaseCardLabel>
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel :title="$t('ro')" :value="datadashboard.L_NUM_OF_RO" />
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel :title="$t('ri')" :value="datadashboard.L_NUM_OF_RI" />
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel
          :title="$t('incoming_processing')"
          :value="datadashboard.L_NUM_OF_PROCESSING"
        />
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel
          :title="$t('incoming_completion')"
          :value="datadashboard.L_NUM_OF_COMPLETE"
        />
      </Col16Layout>
    </template>
    <template v-slot:masterAction>
      <v-row justify="end" class="mr-1" :disabled="isProcessing">
        <BaseButton
          icon_type="search"
          :btn_text="$t('search')"
          @onclick="searchMain"
        />
        <BaseButton
          icon_type="add_new"
          :btn_text="$t('add_new')"
          @onclick="addNew"
        />
        <BaseButton
          icon_type="update"
          :btn_text="$t('update')"
          @onclick="updateRI"
        />
        <BaseButton
          icon_type="print"
          :btn_text="$t('print')"
          @onclick="printRI(1)"
        />
      </v-row>
    </template>

    <template v-slot:masterFillter>
      <v-row class="pt-0"  >
        <Col26Layout class="pt-0">
          <BaseSelect
            :label="$t('company')"
            v-model="pCompanyPK"
            :lstData="lstCompany"
            item-text="TEXT"
            item-value="PK"
          />
        </Col26Layout>
        <Col16Layout class="pt-0">
          <BaseSelect
            :label="$t('biz_center')"
            v-model="pBizCenterPK"
            :lstData="lstBiz"
            item-text="TEXT"
            item-value="PK"
          />
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseSelect
            :label="$t('slip_status')"
            v-model="fSTATUS"
            :lstData="lstStatus"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseInput v-model="fRI_NO" :label="$t('ri_no')" @keyPressEnter="searchMain"/>
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseInput v-model="fRO_NO" :label="$t('ro_no')" @keyPressEnter="searchMain"/>
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseSelect
            :label="$t('origin')"
            v-model="fORIGIN"
            :lstData="lstOrigin"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>

        <Col16Layout class="pt-0">
          <BaseDatePicker :label="$t('ro_date_from')" v-model="fRO_DATE_FROM" />
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseDatePicker :label="$t('ro_date_to')" v-model="fRO_DATE_TO" />
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')"  @keyPressEnter="searchMain"/>
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseInput v-model="fBL_NO" :label="$t('bl_no')" @keyPressEnter="searchMain"/>
        </Col16Layout>

        <Col16Layout class="pt-0">
          <BaseDatePicker :label="$t('ri_date_from')" v-model="fRI_DATE_FROM" default/>
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseDatePicker :label="$t('ri_date_to')" v-model="fRI_DATE_TO" default />
        </Col16Layout>
        <Col16Layout class="pt-0">
          <BaseSelect
            :label="$t('partner_type')"
            v-model="fPARTNER_TYPE"
            :lstData="lstPartnerType"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>

        <Col16Layout class="pt-0">
          <BaseSelect
            :label="$t('incoming_type')"
            v-model="fINCOMING_TYPE"
            :lstData="lstIncomingType"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>

        <Col16Layout class="pt-0">
          <BaseDatePicker
            :label="$t('income_plan_date_from')"
            v-model="fINCOMING_DATE_FROM"
          />
        </Col16Layout >
        <Col16Layout class="pt-0">
          <BaseDatePicker
            :label="$t('income_plan_date_to')"
            v-model="fINCOMING_DATE_TO"
          />
        </Col16Layout>

        <Col16Layout class="pt-0">
          <BaseSelect
            :label="$t('incoming_status')"
            v-model="fINCOMING_STATUS"
            :lstData="lstIncomingStatus"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
            
          />
        </Col16Layout>
      </v-row>
    </template>

    <template v-slot:masterBody="{ DataLayout }">
        <DataGridView
          ref="grdRI"
          :header="[
            { dataField: 'SEQ', caption: $t('seq'), allowEditing: false },
            {
              dataField: 'SLIP_STATUS',
              caption: $t('slip_status'),
              allowEditing: false,
            },
            {
              dataField: 'RI_NO',
              caption: $t('ri_no'),
              allowEditing: false,
            },
            {
              dataField: 'RI_DATE2',
              caption: $t('ri_date'),
              allowEditing: false,
              
            },
            {
              dataField: 'RO_NO',
              caption: $t('ro_no'),
              allowEditing: false,
            },
            {
              dataField: 'RO_DATE2',
              caption: $t('ro_date'),
              allowEditing: false,              
              fixed:true
            },
            {
              dataField: 'INCOME_PLAN_DATE2',
              caption: $t('income_plan_date'),
              allowEditing: false,
            },
            {
              dataField: 'PARTNER_ID',
              caption: $t('partner_id'),
              allowEditing: false,
            },
            {
              dataField: 'PARTNER_NAME',
              caption: $t('partner_name'),
              allowEditing: false,
            },
            {
              dataField: 'INCOME_TYPE',
              caption: $t('income_type'),
              allowEditing: false,
            },
            {
              dataField: 'INCOME_STATUS',
              caption: $t('income_status'),
              allowEditing: false,
            },
            {dataField: 'PALLET_COUNT',caption: $t('pallet_count'), allowEditing: false, formatFloat:'0', summaryType: 'sum'  },
            {
              dataField: 'W_COUNT',
              caption: $t('w_count'),
              allowEditing: false,
              visible: false,
              formatFloat: f_num1,
            },
            {
              dataField: 'P_COUNT',
              caption: $t('p_count'),
              allowEditing: false,
              formatFloat: f_num2,
              summaryType: 'sum'
            },
            {
              dataField: 'QTY',
              caption: $t('qty'),
              allowEditing: false,
              formatFloat: f_num3,
              summaryType: 'sum'
            },
            {
              dataField: 'ITEM_COUNT',
              caption: $t('item_count'),
              allowEditing: false,
            },
            {
              dataField: 'BL_NO',
              caption: $t('bl_no'),
              allowEditing: false,
            },

            {
              dataField: 'CARTON_QTY',
              caption: $t('carton_qty'),
              allowEditing: false,
              summaryType: 'sum'
            },
            {
              dataField: 'ORIGIN',
              caption: $t('origin'),
              allowEditing: false,
            },                
            {dataField: 'R_FR_DT',caption: $t('start_time'), allowEditing: false },
                    {dataField: 'R_TO_DT',caption: $t('end_time'), allowEditing: false },
                    {dataField: 'R_DOCK',caption: $t('dock'), allowEditing: false },
                    {dataField: 'TEMP',caption: $t('temperature'), allowEditing: false },
                    {dataField: 'R_SEAL',caption: $t('seal_no'), allowEditing: false },                                                                                
                    {dataField: 'SERVICE_NAME',caption: $t('item_service_name'), allowEditing: false },
                    {dataField: 'ELECTRICITY_CHARGE',caption: $t('electricity_charge'), allowEditing: false },

            {
              dataField: 'PK',
              caption: $t('pk'),
              allowEditing: false,
              visible: false,
            },
            
          ]"
          sel_procedure="CW_SEL_CS30030_2_NOCACHE"
          :filter_paras="[
            pCompanyPK,
            pBizCenterPK,
            fSTATUS,
            fRI_NO,
            fRO_NO,
            fORIGIN,
            fRO_DATE_FROM,
            fRO_DATE_TO,
            fCONSIGNOR,
            fBL_NO,
            fRI_DATE_FROM,
            fRI_DATE_TO,
            fPARTNER_TYPE,
            fINCOMING_TYPE,
            fINCOMING_DATE_FROM,
            fINCOMING_DATE_TO,
            fINCOMING_STATUS,
          ]"
          :max_height="DataLayout.masterBodyHeight"
          @is_process="isProcessing = $event"
          @cellDblClickData="masterCellDblClickData"
        />
    </template>

    <AlertDialog ref="alertDialog" />
    <ConfirmDialog
      ref="confirmDialog"
      :dialogInfo="[$t('do_you_want_delete')]"
      @onConfirm="onDelete()"
    />
   
    <form-entry ref="refFormEntry"  @callBackData="callBackData"/>
  </DefaultLayout>
</template>
<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FormEntry from "@/pages/CS/30/CS30030_POP01";

export default {
  layout: "default",
  middleware: "user",
  props: ["PK"],
  components: {
    DefaultLayout,
    AlertDialog,
    ConfirmDialog,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    FormEntry
  },
  data: () => ({
    layoutData: null,
    datadashboard: {
      TODAY: "",
      L_NUM_OF_RO: 0,
      L_NUM_OF_RI: 0,
      L_NUM_OF_PROCESSING: 0,
      L_NUM_OF_COMPLETE: 0,
    },

    fSTATUS: null,
    fRI_NO: null,
    fRO_NO: null,
    fORIGIN: null,
    fRO_DATE_FROM: null,
    fRO_DATE_TO: null,
    fCONSIGNOR: null,
    fBL_NO: null,
    fRI_DATE_FROM: null,
    fRI_DATE_TO: null,
    fPARTNER_TYPE: null,
    fINCOMING_TYPE: null,
    fINCOMING_DATE_FROM: null,
    fINCOMING_DATE_TO: null,
    fINCOMING_STATUS: null,

    lstCompany: [],
    lstBiz: [],
    pCompanyPK: null,
    pBizCenterPK: null,

    lstStatus: [],
    lstPartnerType: [],
    lstOrigin: [],
    lstIncomingType: [],
    lstIncomingStatus: [],
    lstStorageType: [],

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,

  }),
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },    
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },

  mounted() {
   
    
  },
  created()
  {
     this.bodyInnit();
    this.dashboardLoad();
  },
  watch: {

    pCompanyPK(value) {
      this.loadBizCenter();
    },
    "riMaster.TCO_COMPANY_PK"(val) {
      this.loadBizCenter2();
    },
    roCompany(val) {
      this.loadBizCenter3();
    },
    "datadashboard.TODAY"(val)
    {
      this.dashboardLoad();
    }
  },
  methods: {
    async bodyInnit() {
      this.isProcessing = true;
      this.f_num1 = this.cwCommonParam.CW_F_NUM1;
      this.f_num2 = this.cwCommonParam.CW_F_NUM2;
      this.f_num3 = this.cwCommonParam.CW_F_NUM3;

      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

      this.pCompanyPK = this.user.TCO_COMPANY_PK;
      if (!this.pCompanyPK) {
        if (this.lstCompany.length > 0) {
          this.pCompanyPK = this.lstCompany[0].PK;
        }
      }

      // this.$refs.refFormEntry.lstCompany = [...this.lstCompany];
      // this.$refs.refFormEntry.riMaster.TCO_COMPANY_PK = this.pCompanyPK;
      // this.$refs.refFormEntry.roCompany = this.pCompanyPK;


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


    callBackData(obj) {        
        if (obj == 1)
        {
          this.searchMain();         
        }       
    },

    async loadBizCenter() {
      this.isProcessing = true;
      let param = [this.pCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS30030_1",

        para: [this.datadashboard.TODAY],
        elname: [
          "_rowstatus",
          "L_NUM_OF_RO",
          "L_NUM_OF_RI",
          "L_NUM_OF_PROCESSING",
          "L_NUM_OF_COMPLETE",
        ],
        data: this.datadashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.datadashboard.L_NUM_OF_RO = row.L_NUM_OF_RO;
        this.datadashboard.L_NUM_OF_RI = row.L_NUM_OF_RI;
        this.datadashboard.L_NUM_OF_PROCESSING = row.L_NUM_OF_PROCESSING;
        this.datadashboard.L_NUM_OF_COMPLETE = row.L_NUM_OF_COMPLETE;
      }
    },

    searchMain() {
      this.$refs.grdRI.loadData();
      this.dashboardLoad();
    },
    masterCellDblClickData(data) {
      this.updateRI();
    },
    addNew() {
      //this.$refs.masterLayout.showDetail(); // TEST
      this.$refs.refFormEntry.dialogIsShow = true;
    },
    updateRI() {
      if (this.$refs.grdRI.getSelectRowsData().length > 0) {
        let row = this.$refs.grdRI.getSelectRowsData()[0];

        this.$refs.refFormEntry.riMaster.TLG_RO_IN_REQ_M_PK = row.PK;
        this.$refs.refFormEntry.dialogIsShow = true;    
      }

      //PK
    },

    printRI(obj) {
      if (obj == 1) {
        let selectRows3 = this.$refs.grdRI.getSelectRowsData().length;
        if (selectRows3 == 0) {
          this.showNotification(
            "danger",
            this.$t("pls_choose_one_detail_first"),
            ""
          );
          return;
        }
        this.onReport(
          this.$refs.grdRI.getSelectRowsData()[0].PK,
          this.$refs.grdRI.getSelectRowsData()[0].TCO_COMPANY_PK
        );
      } else if (obj == 2) {
        if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)) {
          return;
        }
        this.onReport(
          this.riMaster.TLG_RO_IN_REQ_M_PK,
          this.riMaster.TCO_COMPANY_PK
        );
      }

      // console.log(this.$refs.masterLayout);
      // console.log(this);
    },

    async onReport(PK, TCO_COMPANY_PK) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf"; 

      switch (report_no) {
        case "01": {
          report_path = "report/CS/30/rpt_CS30030_01.xlsx";
          report_name = "rpt_CS30030_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                { range: "A1:AI3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.pBizCenterPK]  },//header
                {
                  range: "A4:AI22",
                  proc: "CW_RPT_CS30030_01_1",
                  params: [...p_param],
                }, //master
              ],
              insertRows: [
                {
                  startRow: 15,
                  proc: "CW_RPT_CS30030_01_2",
                  params: [...p_param],
                  stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                },
              ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: { template: report_path, excel: JSON.stringify(excel), convert: report_name_ext },
      });
      if (res) {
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

    riClose(val) {
      this.searchMain();
    },
    
  },
};
</script>
