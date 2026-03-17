<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense align="start" justify="space-between">
      <!-- Left Side -->
      <v-col lg="4" cols="12">
        <v-card outlined tile>
          <v-container fluid class="pt-1 pb-0">
            <!-- Search Bar -->
            <v-row
              dense
              align="center"
              justify="space-between"
              id="leftSearchPanel"
            >
              <!-- Company -->
              <v-col cols="12" class="pt-2">
                <div class="d-flex justify-space-between">
                  <BaseSelect
                    :label="$t('Company')"
                    :lstData="companyList"
                    item-text="TEXT"
                    item-value="PK"
                    v-model="selectedCompany"
                  />
                  <div class="mx-2"></div>
                  <BaseButton
                    icon_type="search"
                    :btn_text="$t('search')"
                    @onclick="On_Click('GRD_LEFT')"
                  />
                </div>
              </v-col>
              <!-- Biz Center -->
              <v-col cols="12" class="pt-2">
                <BaseSelect
                  item-text="TEXT"
                  item-value="PK"
                  :label="$t('Biz_Center')"
                  :lstData="bizList"
                  v-model="selectedBiz"
                />
              </v-col>
              <!-- Consignor -->
              <v-col cols="12" class="pt-2">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('consignor')"
                  v-model="left_consignor"
                  @keypress.enter="On_Click('GRD_LEFT')"
                ></v-text-field>
              </v-col>
              <!-- Closing Date -->
              <v-col cols="12" class="pt-2">
                <div class="d-flex align-center justify-space-between">
                  <date-picker
                    :label="$t('closing_from_date')"
                    @returnValue="fromDate = $event"
                  ></date-picker>
                  <div class="mx-2"></div>
                  <date-picker
                    :label="$t('closing_to_date')"
                    @returnValue="toDate = $event"
                  ></date-picker>
                </div>
              </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="space-between">
              <v-col cols="12" class="px-0 pt-0">
                <DataGridView
                  ref="dataGridLeft"
                  :header="[
                    {
                      dataField: 'SEQ',
                      caption: this.$t('seq'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'DAILY_DATE',
                      caption: this.$t('date'),
                      allowEditing: false,
                      dataType: 'date'
                    },
                    {
                      dataField: 'PARTNER_ID',
                      caption: this.$t('partner_id'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'PARTNER_NAME',
                      caption: this.$t('partner_name'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'ROOM',
                      caption: this.$t('room'),
                      allowEditing: false,
                    },
                  ]"
                  sel_procedure="CW_SEL_CS71020_1_NOCACHE"
                  :filter_paras="[
                    this.selectedCompany,
                    this.selectedBiz,
                    this.left_consignor,
                    this.fromDate,
                    this.toDate,
                  ]"
                  :max_height="limitHeightLeft"
                  @cellClick="onCellClickGrdSearch"
                  @is_process="isProcessing = $event"
                />
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
      <!-- Right Side -->
      <v-col lg="8" cols="12">
        <v-card
          outlined
          tile
          class="w-100"
          :min-height="limitHeightRight"
          :max-height="limitHeightRight"
          style="overflow-y: auto"
        >
          <v-form lazy-validation ref="entryForm" v-model="formIsValid">
            <div class="d-flex flex-column justify-space-between">
            </div>
            <!-- <div class="d-flex flex-column justify-space-between">
              <v-row dense align="center" justify="space-between">
              <v-col cols="4" class="px-0 pt-0">
              </v-col>
              <v-col cols="4" class="px-0 pt-0">
                <date-picker
                    :label="$t('input_date')"
                    @returnValue="input_date = $event"
                  ></date-picker>
              </v-col>
              <v-col cols="4" class="px-0 pt-0">
              </v-col>
              </v-row>
            </div> -->
            <div class="d-flex flex-column justify-space-between">
              <DataGridView
                ref="dataGridSummary"
                :header="header1"
                sel_procedure="CW_SEL_CS71020_2_NOCACHE"
                :filter_paras="[
                  this.SETTLE_DD_M_PK,
                  this.input_date
                ]"
                :max_height="limitHeightRightG"
                @is_process="isProcessing = $event"
              />
            </div>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import { DxFilterRow } from "devextreme-vue/data-grid";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/

export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    AlertDialog,
    DynamicDialog,
    DatePicker,
    PartnerDialog,
  },
  /*############### data ####################*/
  data: () => ({
    formIsValid: undefined,
    dynamicHeader: [],
    selectedCompany: null,
    selectedCompany_2: null,
    companyList: [],
    selectedBiz: null,
    selectedBiz_2: null,
    bizList: [],
    left_consignor: "",
    SETTLE_DD_M_PK: "",
    L_TCO_BUSPARTNER_PK: "",
    fromDate: "",
    toDate: "",
    mstData: {
      company: "",
      bizCenter: "",
      consignor: "",
      closingDate: "",
      make_time: "",
      make_by: "",
      status: "",
    },
    tab: null,
    pop_tab_idx: 0,
    f_lag0: true,
    f_lag1: true,
    f_lag2: true,
    f_lag3: true,
    f_lag4: true,
    f_lag5: true,

    btn_load: false,
    btn_release: true,
    btn_confirm: true,
    btn_unconfirm: true,
    input_date:"",
    header1:[],
    arrayHeader:[]
  }),
  /*############### created #######################*/
  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getListCodes();
  },
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightLeft() {
      if (this.$vuetify.breakpoint.lgAndUp) {
        return this.formContainerHeight - $("#leftSearchPanel").height() - 50;
      } else if (
        this.$vuetify.breakpoint.mdAndDown &&
        !this.$vuetify.breakpoint.xsOnly
      ) {
        return (
          this.formContainerHeight * 0.5 - $("#leftSearchPanel").height() - 50
        );
      } else {
        return;
      }
    },
    limitHeightRightG(){
      if (this.$vuetify.breakpoint.lgAndUp) {
        return this.formContainerHeight - 20;
      } else if (
        this.$vuetify.breakpoint.mdAndDown &&
        !this.$vuetify.breakpoint.xsOnly
      ) {
        return this.formContainerHeight * 0.5 - 20;
      } else {
        return;
      }
    },
    limitHeightRight() {
      if (this.$vuetify.breakpoint.lgAndUp) {
        return this.formContainerHeight - 10;
      } else if (
        this.$vuetify.breakpoint.mdAndDown &&
        !this.$vuetify.breakpoint.xsOnly
      ) {
        return this.formContainerHeight * 0.5 - 10;
      } else {
        return;
      }
    },
  },
  /*############### mounted #######################*/
  mounted() {},
  /*############### methods #######################*/
  methods: {
    async getListCodes() {
      const dsoCompany = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.user.PK],
      };
      const resultCompany = await this._dsoCall(dsoCompany, "select", false);
      this.companyList = resultCompany ? resultCompany : [];
      const dsoBiz = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: [this.selectedCompany],
      };
      const resultBiz = await this._dsoCall(dsoBiz, "select", false);
      this.bizList = resultBiz ? resultBiz : [];
    },
    On_Click(obj) {
      this.action_dlg = obj;
      switch (obj) {
        case "CONSIGNOR":
        case "CONSIGNOR_POP":
          this.$refs.partnerDialog.dialogIsShow = true;
          break;
        case "GRD_LEFT":
          this.$refs.dataGridLeft.loadData();
          break;
        case "RELOAD":
          if (!this.$refs.entryForm.validate()) {
            return this.showNotification(
              "warning",
              this.$t("please_input_closing_date", "common"),
              ""
            );
          }
          this.OnReload("Reload");
          this.$refs.dataGridLeft.loadData();
          break;
        case "CONFIRM":
          this.OnConfirm("CONFIRM");
          this.GetStatus();
          this.$refs.dataGridLeft.loadData();
          break;
        case "UNCONFIRM":
          this.OnUnConfirm("UNCONFIRM");
          this.GetStatus();
          this.$refs.dataGridLeft.loadData();
          break;
        case "DELETE":
          this.OnDeleteAll("DELETE");
          this.GetStatus();
          this.$refs.dataGridLeft.loadData();
          this.$refs.dataGridSummary.loadData();
          this.$refs.dataGridStockDetail.loadData();
          this.$refs.dataGridInOutCharge.loadData();
          this.$refs.dataGridServiceItemDetail.loadData();
          break;
      }
    },
    onCellClickGrdSearch(_event) {
      //console.log(_event);
      this.SETTLE_DD_M_PK = _event.data.PK;
      this.input_date     = _event.data.DAILY_DATE;

      this.arrayHeader   = _event.data.ROOM.split(',');
      if(this.arrayHeader.length === 0)
      {
        this.arrayHeader = _event.data.ROOM;
      }
      //console.log(this.arrayHeader);
       setTimeout(() => {
        this.getHeader();
      }, 100);
       this.$refs.dataGridSummary.loadData();
    },
    getHeader() {
      //console.log("getHeader");
      let head2 = [];
      this.header1 = [
        {
          dataField: "INPUT_TIME",
          caption: this.$t("time"),
          cssClass: "cell-align-center",
        },
      ];
      let header_nm_main = "";
      let header_datafield = "";
      let header_pk_nm = "";
      let header_pk_datafield = "";
      for (let i = 0; i < this.arrayHeader.length; i++) {
        header_nm_main = "room_" + this.arrayHeader[i].toLowerCase().trim();
        header_datafield = this.arrayHeader[i];
        head2 = [];
        head2 = [
          {
            dataField: header_datafield,
            caption: this.$t(header_nm_main),
            allowEditing: false,
            formatFloat: '1',
            cssClass: 'cell-align-center',
         },
        ];
        this.header1 = this.header1.concat(head2);
      }
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
 