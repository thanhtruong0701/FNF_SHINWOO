<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="px-1 pt-2">
      <v-row>
        <v-col md="2">
          <BaseDatePicker
            v-model="fromDate"
            :label="$t('from_date')"
            pretoday="30"
          />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="toDate" :label="$t('to_date')" default />
        </v-col>
        <v-col md="3">
          <BaseSelect
            :label="$t('plant')"
            :lstData="plantList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPlant"
          />
        </v-col>
        <v-col md="5" class="d-flex justify-end">
          <BaseButton
            btn_type="icon"
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="OnSearch"
          />
          <BaseButton
            btn_type="icon"
            icon_type="new"
            :btn_text="$t('new')"
            @onclick="OnNew"
          />
          <BaseButton
            btn_type="icon"
            icon_type="delete"
            :btn_text="$t('delete')"
            @onclick="OnDelete"
          />
          <BaseButton
            btn_type="icon"
            icon_type="save"
            :btn_text="$t('save')"
            @onclick="OnSave"
          />
          <BaseButton
            btn_type="icon"
            icon_type="excel"
            :btn_text="$t('print_excel')"
            @onclick="OnPrint"
          />
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdData"
            sel_procedure="lg_sel_sh10120"
            upd_procedure="lg_upd_sh10120"
            select_mode="MultipleHideBox"
            :auto_load="true"
            :max_height="limitHeight"
            @cellDblClick="cellDblClick"
            :filter_paras="[this.fromDate, this.toDate, this.selectedPlant]"
            :update_paras="[
              'LOCATION',
              'PO_NO',
              'REQ_DATE',
              'DELI_DATE',
              'REQ_QTY',
              'BOX_NUM',
              'PK',
              'TCO_ITEM_PK',
              'TCO_PARTNER_PK',
              'TCO_BUSPLACE_PK',
            ]"
            :header="[
              { dataField: 'N0', caption: this.$t('no'), allowEditing: true },
              {
                dataField: 'PARTNER_NAME',
                caption: this.$t('customer'),
                allowEditing: true,
              },
              {
                dataField: 'LOCATION',
                caption: this.$t('location'),
                allowEditing: true,
                lookup: {
                  displayExpr: 'NAME',
                  valueExpr: 'CODE',
                  dataSource: this.locationList,
                },
              },
              {
                dataField: 'PO_NO',
                caption: this.$t('po_no'),
                allowEditing: true,
              },
              {
                dataField: 'ITEM_CODE',
                caption: this.$t('item_code'),
                allowEditing: true,
              },
              {
                dataField: 'REQ_DATE',
                caption: this.$t('req_date'),
                allowEditing: true,
                dataType: 'date',
              },
              {
                dataField: 'DELI_DATE',
                caption: this.$t('deli_date'),
                allowEditing: true,
                dataType: 'date',
              },
              {
                dataField: 'REQ_QTY',
                caption: this.$t('req_qty'),
                allowEditing: true,
                formatFloat: '2',
              },
              {
                dataField: 'BOX_NUM',
                caption: this.$t('box_num'),
                allowEditing: true,
              },
              {
                dataField: 'BLENDING',
                caption: this.$t('blending'),
                allowEditing: true,
              },
              {
                dataField: 'SIZE_CODE',
                caption: this.$t('size_code'),
                allowEditing: true,
              },
              {
                caption: this.$t('color_code'),
                columns: [
                  {
                    dataField: 'CAP_COLOR_CODE',
                    caption: this.$t('cap'),
                    allowEditing: true,
                  },
                  {
                    dataField: 'BODY_COLOR_CODE',
                    caption: this.$t('body'),
                    allowEditing: true,
                  },
                ],
              },
              {
                caption: this.$t('color_name'),
                columns: [
                  {
                    dataField: 'CAP_COLOR_NAME',
                    caption: this.$t('cap'),
                    allowEditing: true,
                  },
                  {
                    dataField: 'BODY_COLOR_NAME',
                    caption: this.$t('body'),
                    allowEditing: true,
                  },
                ],
              },
              {
                dataField: 'PRINT_TYPE',
                caption: this.$t('print_type'),
                allowEditing: true,
              },
              {
                caption: this.$t('art_work'),
                columns: [
                  {
                    dataField: 'CAP_CHAR',
                    caption: this.$t('cap_char'),
                    allowEditing: true,
                  },
                  {
                    dataField: 'BODY_CHAR',
                    caption: this.$t('body_char'),
                    allowEditing: true,
                  },
                ],
              },
              {
                caption: this.$t('ink_work'),
                columns: [
                  {
                    dataField: 'CAP_INK',
                    caption: this.$t('cap_ink'),
                    allowEditing: true,
                  },
                  {
                    dataField: 'IBODY_INK',
                    caption: this.$t('ibody_ink'),
                    allowEditing: true,
                  },
                ],
              },
            ]"
          />
        </v-col>
      </v-row>
    </v-card>
    <partner-dialog
      ref="refPartnerDialog"
      @callBackData="handleReturnedPartner"
    />
    <item-logistic-dialog
      ref="refItemLogisticDialog"
      @callBackData="callBackItemLogistic"
    />
    <GwLoading :visible="showLoading" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    ItemLogisticDialog: () => import("@/components/dialog/ItemLogisticDialog"),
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
    locationList: [],
    showLoading: false
  }),
  async mounted() {
    this.companyList = await this._getCompanyByUser(this.user.PK);
    this.selectedCompany = this.companyList[0]["PK"];
    this.getPlant();
    this.departmentList = await this._getOrg(this.selectedCompany);
    this.locationList = [
      { CODE: "N", NAME: this.$t("north") },
      { CODE: "C", NAME: this.$t("center") },
      { CODE: "S", NAME: this.$t("south") },
    ];
    this.OnSearch();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 200;
    },
  },
  methods: {
    cellDblClick(e) {
      if (e.column.dataField == "PARTNER_NAME") {
        this.$refs.refPartnerDialog.dialogIsShow = true;
      } else if (e.column.dataField == "ITEM_CODE") {
        this.$refs.refItemLogisticDialog.dialogIsShow = true;
      }
    },
    callBackItemLogistic(item) {
      console.log(item);
      this.$refs.grdData.setCellSelected("ITEM_CODE", item.ITEM_CODE);
      this.$refs.grdData.setCellSelected("TCO_ITEM_PK", item.PK);
    },
    handleReturnedPartner(item) {
      this.$refs.grdData.setCellSelected(
        "PARTNER_NAME",
        item.PARTNER_ID + " - " + item.PARTNER_NAME
      );
      this.$refs.grdData.setCellSelected("TCO_PARTNER_PK", item.PK);
    },
    OnNew() {
      this.$refs.grdData.addRowStruct({ TCO_BUSPLACE_PK: this.selectedPlant });
    },
    OnDelete() {
      this.$refs.grdData.deleteRows();
    },
    OnSave() {
      this.$refs.grdData.saveData();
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
    async OnPrint() {
      try {
        this.showLoading = true;
        const params = [ this.fromDate, this.toDate, this.selectedPlant ];
        let report_name_ext = "xlsx";
        let report_path = "report/SH/10/rpt_SH10120.xlsx"; 
        let report_name = "rpt_SH10120." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A2:S2", proc: "SP_RPT_SH10120_NOCACHE", params: [...params] },
          ],
          insertRows: [
            {                      
              startRow: 4, 
              proc: "SP_RPT_SH10120_NOCACHE", 
              stringColumns: [ "PARTNER_NAME" ],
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
        this.showLoading = false;
      } finally {
        this.showLoading = false;
      }
    }
  },
};
</script>
