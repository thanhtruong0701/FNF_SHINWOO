<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="2" class="py-2">
                <v-select
                  dense
                  outlined
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company')"
                  :items="companyList"
                  v-model="selectedCompany"
                  class="white"
                >
                </v-select>
              </v-col>
              <v-col cols="2" class="py-2">
                <v-select
                  dense
                  outlined
                  hide-details
                  :rules="validationRule.require"
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('biz_place')"
                  :items="bizPlaceList"
                  v-model="lstBizPlace"
                ></v-select>
              </v-col>
              <v-col cols="1" class="py-2">
                <datePicker
                  outlined
                  :label="$t('month')"
                  :type="'month'"
                  @returnValue="month = $event"
                ></datePicker>
              </v-col>
              <v-col cols="3" class="py-2">
                <v-row justify="space-between" no-gutters>
                  <v-col md="6">
                    <datePicker
                      outlined
                      :inputValue="fromDate"
                      :label="$t('fromdate')"
                      :defaultType="'startOfMonth'"
                      @returnValue="fromDate = $event"
                    ></datePicker>
                  </v-col>
                  <v-col md="6" class="pl-2">
                    <datePicker
                      outlined
                      :inputValue="toDate"
                      :label="$t('to_date')"
                      :defaultType="'endOfMonth'"
                      @returnValue="toDate = $event"
                    ></datePicker>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="3" class="py-2">
                <v-text-field
                  dense
                  outlined
                  hide-details
                  @dblclick="openPartnerDialog"
                  :label="$t('partner_id')"
                  v-model="txtPartnerName"
                >
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon
                          v-on="on"
                          :color="currentTheme"
                          @click="openPartnerDialog"
                          >mdi-window-restore</v-icon
                        >
                      </template>
                      <span>{{ $t("show_account") }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon
                          v-on="on"
                          :color="currentTheme"
                          @click="
                              txtPartnerPK = '',
                              txtPartnerID = '',
                              txtPartnerName = ''
                          "
                          >mdi-eraser</v-icon
                        >
                      </template>
                      <span>{{ $t("reset") }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="1" class="py-2">
                <div class="d-flex justify-end">
                  <BaseButton
                    icon_type="search"
                    :btn_text="$t('search')"
                    @onclick="onSearch"
                  />
                </div>
              </v-col>
            </v-row>
            <partner-dialog
              ref="partnerDialog"
              @callBackData="mappingPartner"
            ></partner-dialog>
          </v-container>
        </v-card>
      </v-col>
    </v-row>

    <v-row align="center">
      <v-col cols="12">
        <v-card v-resize="onResize">
          <DataGridView
            ref="grdHeader"
            :header="header_Name"
            sel_procedure="AC_SEL_6060063_OTHER_NO_CACHE"
            :filter_paras="[
              this.selectedCompany,
              this.fromDate,
              this.toDate,
              this.txtPartnerPK,
              this.txtPartnerName,
              this.lstBizPlace
            ]"
            upd_procedure=""
            :update_paras="[]"
            select_mode="Multiple"
            :is_allow_paste="false"
            :max_height="limitHeight"
            @row-updated="onCellChanged"
          />
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template> 






<script>
import moment from "moment";

export default {
  layout: "default",
  middleaware: "user",
  /*--------------- components ------------------------------*/
  components: {
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    DateControl: () => import("@/components/control/DateControl"),
  },
  /*--------------- data ------------------------------*/
  data: () => ({
    actionDialog: false,
    companyList: [],
    selectedMonth: "",
    selectedCompany: "ALL",
    txtPartnerID: "",

    dataList: [],
    selectList: [],
    beforeDataUpdate: [],
    bizPlaceList: [],
    lstBizPlace: "",
    fromDate: "",
    toDate: "",
    month:"",
    txtPartnerName: "",
    header_Name: [],
    txtPartnerPK:"",
    header_Acc: [],
  }),

  /*--------------- created ------------------------------*/
  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    
  },

  /*--------------- computed ------------------------------*/

  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    /*-------------------------------------- */
    limitHeight() {
      return this.windowHeight - 220;
    },
    /*---------------------------------------- */
   
  },

  /*--------------- watch ------------------------------*/

  watch: {
    selectedCompany(value) {
      if (value && this.isProcess == false) {
        this.isProcess = true;
        this.onSearch();
      }
    },
    month(val) {
      console.log(val);
      if (val) {
        this.fromDate = val + "01";
        this.toDate = val + this._maxDateOfMonth(val);
      }
    },
  },
  /*--------------- mounted ------------------------------*/

  mounted() {},

  /*---------------------- methods -------------------------*/
  methods: {
    /*-------Get company list   ---------------*/
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_V2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }

       const dso_account_list = {
        type: "list",
        selpro: "SYS_SEL_ACCOUNT_LIST",
        para: [this.selectedCompany, this.lstBizPlace],
      };
      this.header_Acc = await this._dsoCall(
        dso_account_list,
        "select",
        false
      );
      if (this.header_Acc.length > 0) {
          this.grdHeader();
      }

    },

    /*-------Search ---------------*/
    async onSearch() {
      this.$refs.grdHeader.loadData();
    },
    /*-------openPartnerDialog ---------------*/
    openPartnerDialog() {
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    /*-------mappingPartner ---------------*/
    mappingPartner(item) {
      this.txtPartnerID = item.PARTNER_ID;
      this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      this.txtPartnerPK = item.PK;
    },
    /*-------onExportExcel ---------------*/
    async onExportExcel() {
      try {
        const data_seach = [
          this.selectedCompany,
          this.selectedMonth,
          this.txtPartnerID,
        ];
        this.processingDialog = true;
        const res = await this.$axios.$get("/report/rpt6060064/report1", {
          responseType: "blob",
          params: {
            proc: "ac_rpt_6060064_1",
            para: data_seach,
          },
        });
        //console.log(res);
        if (res) {
          this.processingDialog = false;
          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );
          var file_name = "ac_rpt_6060064_1" + "" + this.user.USER_ID + ".xlsx";
          this._ExcelSaveAs(res, file_name);
        } else {
          this.processingDialog = false;
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    /*-------onSelectionChanged ---------------*/

    onSelectionChanged({ selectedRowKeys }) {
      this.selectList = selectedRowKeys;
    },
    /*-------valueChanged ---------------*/

    valueChanged(e, colName, rowIndex) {
      const newValue = e.value ? "Y" : "N";
      this.changeValue(newValue, colName, rowIndex, true);
    },

    /*-------changeValue ---------------*/
    changeValue(value, key, idx, isModified) {
      this.dataList.map((item, index) => {
        if (index === idx) {
          this.$set(item, key, value);
          if (isModified && item.PK && item._rowstatus != "i") {
            item._rowstatus = "u";
          }
        }
      });
    },

    //===========================================================================================================
    //===========================================================================================================
    //check change data
    /* onCellChanging(data)
        {
          this.beforeDataUpdate =  JSON.parse(JSON.stringify(data.oldData));
        }, */

    onCellChanged(data) {
      let afterUpdateData = data.data;
      let bCheck =
        JSON.stringify(this.beforeDataUpdate) ===
        JSON.stringify(afterUpdateData); // check change data

      if (!bCheck) {
        for (let i = 0; i < this.dataList.length; i++) {
          if (data.data.PK === this.dataList[i].PK && data.data.PK > 0) {
            this.dataList[i]._rowstatus = "u";
            break;
          }
        }
      }

      this.beforeDataUpdate = [];
    },
    
    //===========================================================================================================
     grdHeader() {
       console.log(this.header_Acc);
      const self = this;
      let head2 = [];
      this.header1 = [
        {
          dataField: "STT",
          caption: this.$t("no_"),
        },

        {
          dataField: "PARTNER_ID",
          caption: this.$t("partner_id"),
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("partner_name"),
        },

        /*{
          dataField: "HANDLING",
          caption: this.$t("handling"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
        {
          dataField: "VALUEADDED",
          caption: this.$t("valueadded"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
        {
          dataField: "STORAGE",
          caption: this.$t("storage"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        }*/
      ];

      let header_nm_main = "";
      let header_datafield = "";
      for (let i = 0; i < this.header_Acc.length; i++) {

         header_nm_main = this.header_Acc[i].AC_CODE.trim().toLowerCase() + "_note";
         header_datafield =  this.header_Acc[i].AC_CODE + "_NOTE";

     
         head2 = [];
         head2 = [
               {
                 dataField: header_datafield,
                 caption: this.$t(header_nm_main),
                 editable: true,
                 cssClass: "cell-align-right",
                 customizeText: function ({ value }) {
                   return `${self._formatNumber(value, 2)}`;
                 },
              },
       
         ];
         this.header1 = this.header1.concat(head2);
        }
      for (let i = 0; i < this.header_Acc.length; i++) {

         header_nm_main = this.header_Acc[i].AC_CODE.trim().toLowerCase() + "_other";
         header_datafield =  this.header_Acc[i].AC_CODE + "_OTHER";

     
         head2 = [];
         head2 = [
               {
                 dataField: header_datafield,
                 caption: this.$t(header_nm_main),
                 editable: true,
                 cssClass: "cell-align-right",
                 customizeText: function ({ value }) {
                   return `${self._formatNumber(value, 2)}`;
                 },
              },
       
         ];
         this.header1 = this.header1.concat(head2);
        }
      for (let i = 0; i < this.header_Acc.length; i++) {

         header_nm_main = this.header_Acc[i].AC_CODE.trim().toLowerCase() + "_ar";
         header_datafield =  this.header_Acc[i].AC_CODE + "_AR";

     
         head2 = [];
         head2 = [
               {
                 dataField: header_datafield,
                 caption: this.$t(header_nm_main),
                 editable: true,
                 cssClass: "cell-align-center",
                 customizeText: function ({ value }) {
                   return `${self._formatNumber(value, 1)}`;
                 },
              },
       
         ];
         this.header1 = this.header1.concat(head2);
      }
      this.header_Name = this.header1;
    },
    //===========================================================================================================
  },
};
</script>
