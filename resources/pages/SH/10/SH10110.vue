<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="px-1 pt-2">
      <v-row>
        <v-col md="2">
          <BaseDatePicker v-model="fromDate" :label="$t('from_date')" pretoday="30" />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="toDate" :label="$t('to_date')" default />
        </v-col>
        <v-col md="3">
          <BaseSelect
            :label="$t('department')"
            :lstData="departmentList"
            item-text="TEXT"
            item-value="PK"
            v-model="selectedDepartment"
          />
        </v-col>
        <v-col md="2">
          <BaseSelect
            :label="$t('plant')"
            :lstData="plantList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPlant"
          />
        </v-col>
        <v-col md="2">
          <p style="color:red">{{ totalRows + " " + $t("rows") }}</p>
        </v-col>
        <v-col md="1" class="d-flex justify-end">
          <BaseButton
            btn_type="icon"
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="OnSearch"
          />
          <BaseButton
            btn_type="icon"
            icon_type="excel"
            :btn_text="$t('print_excel')"
            @onclick="OnPrint('xlsx')"
          />
          <!-- <BaseButton
            btn_type="icon"
            icon_type="pdf"
            :btn_text="$t('print_pdf')"
            @onclick="OnPrint('pdf')"
          /> -->
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdData"
            sel_procedure="lg_sel_sh10110"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
            @rowCount="rowCount"
            :filter_paras="[
              this.selectedDepartment,
              this.fromDate,
              this.toDate,
              this.selectedPlant,
            ]"
            :header="headers"
          />
        </v-col>
      </v-row>
    </v-card>
    <GwLoading :visible="showLoading" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    GwLoading: () => import("@/components/control/GwLoading")
  },
  data: () => ({
    companyList: [],
    selectedCompany: "",
    fromDate: null,
    toDate: null,
    plantList: [],
    selectedPlant: "",
    departmentList: "",
    selectedDepartment: "",
    totalRows: 0,
    showLoading: false
  }),
  async mounted() {
    this.companyList = await this._getCompanyByUser(this.user.PK);
    this.selectedCompany = this.companyList[0]["PK"];
    this.getPlant();
    this.departmentList = await this._getOrg(this.selectedCompany);
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*90)/100);
    },
    headers() {
      return [
        {
          dataField: 'SLIP_NO',
          caption: this.$t('order_no'),
          allowEditing: false,
        },
        {
          dataField: 'PARTNER_NAME',
          caption: this.$t('customer'),
          allowEditing: false,
        },
        {
          dataField: 'ITEM_NAME',
          caption: this.$t('product'),
          allowEditing: false,
        },
        {
          dataField: 'SPEC',
          caption: this.$t('spec'),
          allowEditing: false,
        },
        {
          dataField: 'ITEM_ETD',
          caption: this.$t('req_date'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'ORD_QTY',
          caption: this.$t('ord_qty'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '0',
        },
        {
          dataField: 'TAKEOUT_QTY',
          caption: this.$t('deli_qty'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '0',
        },
        {
          dataField: 'DELI_DATE',
          caption: this.$t('deli_date'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'UNDELI_QTY',
          caption: this.$t('undeli_qty'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '0',
        },
        {
          dataField: 'POSSIBLE_DATE',
          caption: this.$t('possible_date'),
          allowEditing: false,
          dataType: 'date'
        },
        {
          dataField: 'PLANT',
          caption: this.$t('plant'),
          allowEditing: false,
        },
      ]
    }
  },
  methods: {
    rowCount(rows) {
      this.totalRows = rows;
    },
    async getPlant() {
      const dso = {
        type: "list",
        selpro: "lg_sel_tco_busplace_factory",
        para: ["", "F1,F2"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      this.plantList = result ? result : [];
    },
    async OnSearch() {
      this.$refs.grdData.loadData();
    },
    async OnPrint(type) {
      try {
        this.showLoading = true;
        const params = [this.selectedDepartment, this.fromDate, this.toDate, this.selectedPlant];
        let report_name_ext = type;
        let report_path = "report/SH/10/rpt_SH10110.xlsx"; 
        let report_name = "rpt_SH10110." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A4:O4", proc: "SP_RPT_SH10110_0_NOCACHE", params: [...params] },
          ],
          insertRows: [
            { 
              startRow: 8, 
              proc: "SP_RPT_SH10110_0_NOCACHE", 
              stringColumns: [ "SLIP_NO" ],
              sumColumns: [ "ORD_QTY", "TAKEOUT_QTY", "UNDELI_QTY" ],
              total: [
                { 
                  column: null, 
                  isDisplay: true, 
                  type: "SUM", 
                  text: "Total ", 
                  isMerge: true, 
                  isGrandTotal: true, 
                  font: { size: 13, bold: true }, 
                  merge:{ from: 1, to: 6 }, 
                  fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                }
              ],
              params: [...params]
            }
          ],
        }];

        const res = await this.$axios.$get('/dso/makereport', { 
          responseType: "blob", 
          params: { 
            template: report_path, 
            excel: JSON.stringify(excel), 
            convert: report_name_ext  
          } 
        });
        if(res) {
          this._ExcelSaveAs(res, report_name);
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000 );
        }
      } catch (error) {
        console.log("error:", error)
        this.showLoading = false;
      } finally {
        this.showLoading = false;
      }
    }
  },
};
</script>
