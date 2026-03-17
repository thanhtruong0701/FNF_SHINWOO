<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense align="center">
              <v-col cols="1">
                <datePicker
                  :label="$t('from')"
                  :defaultType="'startOfMonth'"
                  @returnValue="from_date = $event"
                >
                </datePicker>
              </v-col>
               <v-col cols="1">
                <datePicker
                  :label="$t('date_to')"
                  :defaultType="'startOfMonth'"
                  @returnValue="date_to = $event"
                >
                </datePicker>
              </v-col>
              <v-col cols="1" align="right">
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSearch"
                      v-on="on"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("search") }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn v-on="on" icon tile color="success" @click="OnPrint()" :title="$t('btnexcel')">
                        <v-icon>mdi-file-excel</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("report") }}</span>
                </v-tooltip>
              </v-col>
              <v-col cols="9"></v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                  <DxDataGrid
                    column-resizing-mode="widget"
                    :allow-column-resizing="true"
                    :column-auto-width="$vuetify.breakpoint.smAndDown"
                    :data-source="dataList"
                    :height="limitHeight"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    @selection-changed="onSelectionChanged"
                    :columns="defaultHeader"
                  >
                    <DxPaging :page-size="dataList.length" />
                    <DxSelection mode="multiple" show-check-boxes-mode="none"  />
                  </DxDataGrid>
                </v-card>
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    datePicker: () => import("@/components/control/DatePicker"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog")
  },
  data: () => ({
    selectedRowsDatas: [],
    statusList: [],
    selectedCompany: "",
    companyList: [],
    selectedStatus: "0", //approve
    multiSelectMode: false,
    dataList: [],
    txtVoucherNo: "",
    defaultHeader: [],
    voucherTypeList: [],
    selectedVoucherType: "%",
    from_date: "",
    date_to: "",
    transTypeList: [],
    selectedTransType: "%"
  }),

  watch: {
    selectedStatus() {
      this.onSearch();
    }
  },
  async created() {
    this.BuildHeader();
  },
  computed: {
    limitHeight() {
      return this.windowHeight - 200;
    },
    user() {
      return this.$store.getters["auth/user"];
    }
  },

  methods: {
    
    onSelectionChanged({ selectedRowsData }) {
      this.selectedRowsDatas = selectedRowsData;
    },
    BuildHeader() {
      let head1 = [];
      head1 = [
        {
          dataField: "INSPECTION_DT",
          caption: this.$t("inspection_date"),
          width: "150"
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          width: "120"
        },
        {
          dataField: "ar_partner_nm",
          caption: this.$t("ar_partner_nm"),
          width: "120"
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: "295"
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: "297"
        },
        {
          dataField: "DEFECT_QTY",
          caption: this.$t("qty"),
          width: "100"
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          width: "100"
        },
        {
          dataField: "DC_AMOUNT",
          caption: this.$t("dc_amount"),
          width: "200"
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount"),
          width: "200"
        },
        {
          dataField: "AR_AMOUNT",
          caption: this.$t("ar_amount"),
          width: "200"
        }
      ];
      this.defaultHeader = head1;
    },
    async onSearch() {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5070020_SEARCH", 
        para: [
          this.from_date,
          this.date_to
        ]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dataList = result;
      }
    },
    async OnPrint(){
      try {
        this.processingDialog = true;
        var res = null;
         //res = await this.$axios.$get("/report/rpt5010090_v01/rpt5010090", {  
          res = await this.$axios.$get("/report/rpt5070020_v01/rpt5070020", {  
            responseType: "blob",
            params: {
              para: [{p_from_date: this.from_date,p_date_to: this.date_to}] 
            }
          });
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
  }
};
</script>
