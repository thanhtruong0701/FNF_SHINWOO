<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="3">
                <v-select
                  dense
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company', 'common')"
                  :items="companyList"
                  v-model="selectedCompany"
                  class="white"
                >
                </v-select>
              </v-col>

              <v-col cols="1">
                <date-picker
                  :label="$t('from_date')"
                  @returnValue="from_date = $event"
                  dense
                  hide-details
                >
                </date-picker>
              </v-col>
              <v-col cols="1">
                <date-picker
                  :label="$t('to_date')"
                  @returnValue="to_date = $event"
                  dense
                >
                </date-picker>
              </v-col>
              <v-col cols="1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('partner_id')"
                  @keypress.enter="search"
                  @dblclick="openPartnerDialog"
                  v-model="txtPartnerID"
                ></v-text-field>
              </v-col>
              <v-col cols="5">
                <v-text-field
                  readonly
                  dense
                  hide-details 
                  :label="$t('partner_name')"
                  @keypress.enter="search"
                  @dblclick="openPartnerDialog"
                  v-model="txtPartnerName"
                ></v-text-field>
              </v-col>
              <v-col cols="1">
                <v-btn
                  icon
                  tile
                  :color="currentTheme"
                  :disabled="isProcessing"
                  @click="onSearch"
                >
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
                <v-btn
                  icon
                  tile
                  v-show="false"
                  color="success"
                  :disabled="isProcessing"
                  @click="onExportExcel"
                >
                  <v-icon>mdi-file-excel</v-icon>
                </v-btn>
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
          <DxDataGrid
            ref="grid_RATE"
            column-resizing-mode="widget"
            :allow-column-resizing="true"
            :data-source="dataList"
            :height="limitHeight"
            :show-borders="true"
            :show-row-lines="true"
            :loadPanel="{
              enabled: true,
              text: $t('is_loading', 'common')
            }"
            @row-updated="onCellChanged"
            @selection-changed="onSelectionChanged"
            :columns="grdHeader"
          >
            <DxPaging :page-size="dataList.length" />
            <DxKeyboardNavigation :edit-on-key-press="true" />
            <DxSelection mode="single" v-if="true" />
          </DxDataGrid>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",
  /*--------------- components ------------------------------*/
  components: {
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    datePicker: () => import("@/components/control/DatePicker")
  },
  /*--------------- data ------------------------------*/
  data: () => ({
    actionDialog: false,
    companyList: [],
    from_date: "",
    to_date: "",
    selectedCompany: "ALL",
    txtPartnerID: "",
    txtPartnerName: "",
    txtPartnerPK: "",

    dataList: [],
    selectList: [],
    beforeDataUpdate: []
  }),

  /*--------------- created ------------------------------*/
  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
  },

  /*--------------- computed ------------------------------*/

  computed: {
    user: function() {
      return this.$store.getters["auth/user"];
    },
    /*-------------------------------------- */
    limitHeight() {
      return this.windowHeight - 220;
    },
    /*---------------------------------------- */
    grdHeader() {
      const self = this;
      let head1 = [] ;
       head1 = [
        {
          dataField: "TR_DATE",
          caption: this.$t("tr_date"),
          dataType: "date", 
          format: this.curLang.DATE_FORMAT 

        },
        {
          dataField: "SO_NO",
          caption: this.$t("so_no")
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code")
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name")
        },
        {
          dataField: "SPEC",
          caption: this.$t("spec")
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 2)}`;
          }
        },
        {
          dataField: "U_PRICE",
          caption: this.$t("u_price"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        },
        {
          dataField: "DISCOUNT_AMT",
          caption: this.$t("discount_amt"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        },

        {
          dataField: "VAT_AMT",
          caption: this.$t("vat_amt"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        },
        {
          dataField: "DEBIT_AMT",
          caption: this.$t("debit_amt"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        },
        {
          dataField: "CREDIT_AMT",
          caption: this.$t("credit_amt"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        },
        {
          dataField: "BAL_AMT",
          caption: this.$t("bal_amt"),
          customizeText: function({ value }) {
            return `${self._formatNumber(value, 0)}`;
          }
        }
      ];
      return head1;
    }
  },

  /*--------------- watch ------------------------------*/

  watch: {
    selectedCompany(value) {
      if (value && this.isProcess == false) {
        this.isProcess = true;
        this.onSearch();
      }
    },

    txtPartnerID(val) {
      if (!val) {
        this.txtPartnerPK = "";
        this.txtPartnerName = "";
      }
    }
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
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }
    },

    /*-------Search ---------------*/
    async onSearch() {
       if (!this.txtPartnerPK) {
                        return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_select_partner', 'common'))
                  }
      const dso = {
        type: "grid",
        selpro: "ac_sel_6060060_1",
        para: [
          this.selectedCompany,
          this.txtPartnerPK,
          this.from_date,
          this.to_date,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null
        ]
      };
      this.dataList = await this._dsoCall(dso, "select", false);
      
    },
    /*-------openPartnerDialog ---------------*/
    openPartnerDialog() {
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    /*-------mappingPartner ---------------*/
    mappingPartner(item) {
      this.txtPartnerID = item.PARTNER_ID;
      this.txtPartnerName = item.PARTNER_NAME;
      this.txtPartnerPK = item.PK;
    },
    /*-------onExportExcel ---------------*/
    async onExportExcel() {
      try {
        if (!this.txtPartnerPK) {
          this.$refs.txtPartnerID.focus();
          return this.showNotification(
            "warning",
            this.$t("please_select_partner"),
            "",
            4000
          );
        }
        const data_seach = [
          this.selectedCompany,
          this.txtPartnerPK,
          this.from_date,
          this.to_date,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null
        ];
        this.processingDialog = true;
        const res = await this.$axios.$get("/report/rpt6060060/report1", {
          responseType: "blob",
          params: {
            proc: "ac_rpt_6060060_1",
            para: data_seach
          }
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
          let blob = new Blob([res], {
            type:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          let url = window.URL.createObjectURL(blob);
          //console.log(url)
          window.open(url);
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
    }

    //===========================================================================================================
    //===========================================================================================================
  }
};
</script>
