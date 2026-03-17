<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12">
        <v-card class="pa-2 py-0 rounded" outlined tile>
          <v-row class="pt-1" align="center" justify="space-between">
            <v-col md="12" class="pt-2" align="right" justify="space-between">
              <v-row justify="end" class="mr-1">
                <BaseButton
                  icon_type="search"
                  :btn_text="$t('search')"
                  :disabled="isProcessing"
                  @onclick="onSearch()"
                />
                <BaseButton
                  icon_type="save"
                  :btn_text="$t('update')"
                  :disabled="isProcessing"
                  @onclick="onSave()"
                />
                <BaseButton
                  icon_type="print"
                  :btn_text="$t('print')"
                  :disabled="isProcessing"
                />
                <BaseButton
                  icon_type="add_new"
                  :btn_text="$t('int_data')"
                  :disabled="isProcessing"
                  @onclick="onAdd()"
                />
                <BaseButton
                  icon_type="delete"
                  :btn_text="$t('delete')"
                  :disabled="isProcessing"
                  @onclick="onDelete()"
                />
                <BaseButton
                  icon_type="confirm"
                  :btn_text="$t('confirm')"
                  :disabled="isProcessing"
                  @onclick="onConfirm()"
                />
                <BaseButton
                  icon_type="cancel"
                  :btn_text="$t('unconfirm')"
                  :disabled="isProcessing"
                  @onclick="onUnConfirm()"
                />
              </v-row>
            </v-col>
          </v-row>

          <v-row class="pt-0" align="center" justify="space-between">
            <v-col md="4" class="pt-2">
              <BaseSelect
                :label="$t('company')"
                v-model="fCompanyPK"
                :lstData="lstCompany"
                item-text="TEXT"
                item-value="PK"
              />
            </v-col>
            <v-col md="4" class="pt-2">
              <BaseSelect
                :label="$t('biz_center')"
                v-model="fBizCenterPK"
                :lstData="lstBiz"
                item-text="TEXT"
                item-value="PK"
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput v-model="txtCreateBy" :label="$t('create_by')" @keyPressEnter="onSearch()" />
            </v-col>
            <v-col md="2" class="pt-2" align="center">
              <!-- <i style="color: red"
                >{{ $t("rows") }} : {{ this.itemsCount }}
              </i> -->
            </v-col>
          </v-row>
          <v-row class="pt-0" align="center" justify="space-between">
            <v-col md="2" class="pt-0">
              <BaseDatePicker v-model="from_date" default :label="$t('from_date')" />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseTimePicker v-model="from_time" :label="$t('from_time')" />
            </v-col>

            <v-col md="2" class="pt-0">
              <BaseTimePicker v-model="to_time" :label="$t('to_time')" />
            </v-col>
            <v-col md="2" class="pt-0">
              <!-- <BaseDatePicker v-model="to_date" :label="$t('to_date')" /> -->
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput v-model="txtUpdateBy" :label="$t('last_updated_by')" @keyPressEnter="onSearch()" />
            </v-col>
            <v-col md="2" class="pt-0"><v-checkbox dense hide-details class="my-0 py-0" true-value="Y" false-value="N" :label="$t('confirm')" v-model="chckConfirm"></v-checkbox> </v-col>
          </v-row>
        </v-card>
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="12" class="pt-0">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdMaster"
              select_mode="Single"
              :max_height="limitHeight"
              :header="header1"
              @selection-changed="selectionChanged"
              @onSelectionChanged="selectionDataChanged"
              @callSaveResult="onCheck"
              sel_procedure="CW_SEL_CS71010_1_NOCACHE"
              upd_procedure="CW_UPD_CS71010_1"
              :filter_paras="[
                this.fCompanyPK,
                this.fBizCenterPK,
                this.from_date,
                this.from_time,
                this.to_time,
              ]"
              :update_paras="elname"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import HRBasicGrid from "@/components/part/10/controls/hr_grid.vue";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FormEntry from "@/pages/CS/70/CS70090_POP01";

export default {
  layout: "default",
  middleware: "user",
  components: {
    AlertDialog,
    ConfirmDialog,
    FormEntry,
    "hr-grid": HRBasicGrid,
  },
  data: () => ({
    lstCompany: [],
    lstBiz: [],
    txtCreate: "",
    fBizCenterPK: [],
    fCompanyPK: [],
    from_time: "",
    from_date: "",
    itemsCount: "",
    to_date: "",
    to_time: "",
    lstWh: [],
    header1: [],
    elname: [],
    txtCreateBy: "",
    txtUpdateBy: "",
    chckConfirm: 'N'
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.6;
    },
    cwCommonParam() {
      return { ...this.$store.getters["auth/cwCommonParam"] };
    },
  },
  mounted() {},
  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
  },
  created() {
    this.loadWH();
    this.loadCommentCode();
    setTimeout(() => {
      this.getHeader();
    }, 2000);
  },
  methods: {
    getHeader() {
      console.log("getHeader");
      const self = this;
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
      for (let i = 0; i < this.lstWh.length; i++) {
        header_nm_main = "room_" + this.lstWh[i].STRG_ID.toLowerCase().trim();
        header_datafield = this.lstWh[i].STRG_ID.trim() + "_TEMPERATURE";

        header_pk_datafield =
          this.lstWh[i].STRG_ID.trim() + "_" + this.lstWh[i].PK;

        head2 = [];
        head2 = [
          {
            caption: this.$t(header_nm_main),
            alignment: "center",
            columns: [
              {
                dataField: header_datafield,
                caption: this.$t("do_c"),
                editable: true,
                cssClass: "cell-align-center",
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 1)}`;
                },
              },
              {
                dataField: header_pk_datafield,
                visible: false,
                caption: this.$t(header_pk_nm),
              },
            ],
          },
        ];
        this.header1 = this.header1.concat(head2);
      }
    },
    callBackData(obj) {
      if (obj == 1) {
        this.masterSearch();
      }
    },
    async loadWH() {
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_WH",
        para: param,
      };
      this.lstWh = await this._dsoCall(dso, "select", false);
    },
    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdMaster.getDataSource().length;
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

    async onDelete() {
      console.log("onDelete");
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS71010_INIT",
        para: [
          "DEL_DATA",
          this.fCompanyPK,
          this.fBizCenterPK,
          this.from_date,
          "",
        ],
      };
      const result = await this._dsoCall(dso, "process", true);
      if (result.length > 0) {
        this.onSearch();
      }
    },
    async onSave() {
      this.onGetElname();
      this.$refs.grdMaster.saveData();
    },
    async onSearch() {
      this.$refs.grdMaster.loadData();
      this.onCheck();
    
    },
    async onUnConfirm() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS71010_CONFIRM ",
        para: ["UN-COFIRM", this.from_date],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result.length > 0) {
        this.onSearch();
      }
    },
    async onConfirm() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS71010_CONFIRM ",
        para: ["CONFIRM", this.from_date],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result.length > 0) {
        this.onSearch();
      }
    },
    async onAdd() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS71010_INIT",
        para: [
          "INIT_DATA",
          this.fCompanyPK,
          this.fBizCenterPK,
          this.from_date,
          "",
        ],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result.length > 0) {
        this.onSearch();
      }
    },

    async onCheck() {
      const dso = {
        type: "process",
        updpro: "CW_SEL_CS71010_2_NOCACHE",
        para: [this.from_date],
      };
      const result = await this._dsoCall(dso, "process", false);

      if (result.length > 0) {
        this.txtCreateBy = result[0].FIRST_UPDATE;
        this.txtUpdateBy = result[0].LAST_UPDATE;
        this.chckConfirm = result[0].CONFIRM_YN;
        //console.log(result);
      }
    },

    async onGetElname() {
      this.elname = [];
      let header_datafield = "",
        header_pk_datafield = "";
      var elnamet = '[ "INPUT_DATE", "INPUT_TIME"'; //\"_rowstatus\",
      for (let i = 0; i < this.lstWh.length; i++) {
        header_datafield = this.lstWh[i].STRG_ID.trim() + "_TEMPERATURE";
        header_pk_datafield =
          this.lstWh[i].STRG_ID.trim() + "_" + this.lstWh[i].PK;
        elnamet += ', "' + header_pk_datafield + '","' + header_datafield + '"';
      }
      elnamet += "]";
      this.elname = JSON.parse(elnamet);
    },
    selectionDataChanged({ selectedRowsData }) {
      this.selectedItemKeys = selectedRowsData;
    },
    selectionChanged(data) {
      this.selectedItemKeys = data.selectedRowKeys;
    },
    async onReport(PK, TAC_ABPL_PK) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/70/rpt_CS70090_01.xlsx";
          report_name = "rpt_CS70090_01.xlsx";

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:P3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TAC_ABPL_PK],
                }, //header
                {
                  range: "A5:P17",
                  proc: "CW_RPT_CS70090_01_1_NOCACHE",
                  params: [...p_param],
                }, //master
              ],
              insertRows: [
                {
                  startRow: 15,
                  proc: "CW_RPT_CS70090_01_2_NOCACHE",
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
        params: { template: report_path, excel: JSON.stringify(excel) },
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
  },
};
</script>
