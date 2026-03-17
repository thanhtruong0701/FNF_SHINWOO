<template>
  <DefaultLayout ref="masterLayout" :title-detail="$t('Asset Entry')" @onHideDetail="$refs.grdMaster.loadData()">
    <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>

        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />



      </v-row>
    </template>

    <template v-slot:masterFillter>
      <v-row :column="$vuetify.breakpoint.mdAndDown" :disabled="isProcessing" align-content-md>
        <v-col :cols="colum">
          <BaseSelect :label="$t('company')" v-model="fCompanyPK" :lstData="lstCompany" item-text="TEXT" item-value="PK"
            :text_all="$t('all')" />
        </v-col>
        <!--  <v-col :cols="colum">
          <BaseSelect
            :label="$t('biz_center')"
            v-model="fBizCenterPK"
            :lstData="lstBiz"
            item-text="TEXT"
            item-value="PK"
            :text_all="$t('all')"
          />
          </v-col> -->

        <v-col :cols="colum">
          <BaseSelect :label="$t('dept')" v-model="fDept" :lstData="lstDept" item-text="TEXT" item-value="PK"
            :text_all="$t('all')" />
        </v-col>
        <v-col :cols="colum">
          <BaseSelect :label="$t('item_group')" v-model="fItemGrp" :lstData="lstItemGrp" item-text="TEXT" item-value="PK"
            :text_all="$t('all')" />
        </v-col>

        <v-col :cols="colum">
          <BaseSelect :label="$t('item_list')" v-model="fItem" :lstData="lstItem" item-text="TEXT" item-value="PK"
            :text_all="$t('all')" />
        </v-col>

        <v-col :cols="colum">
          <BaseDatePicker v-model="fUseDateFROM" :label="$t('use_date_from')" />
        </v-col>
        <v-col :cols="colum">
          <BaseDatePicker v-model="fUseDateTo" :label="$t('use_date_to')" />
        </v-col>

        <v-col :cols="colum">
          <BaseInput v-model="fasset" :label="$t('asset_serial_model')" />
        </v-col>

        <v-col :cols="colum">
          <BaseSelect :label="$t('status')" v-model="fStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"
            :text_all="$t('all')" />
        </v-col>
        <v-col :cols="colum">
          <BaseSelect :label="$t('project')" v-model="fProject" :lstData="lstProject" item-text="TEXT" item-value="PK"
            :text_all="$t('all')" />
        </v-col>

        <v-col :cols="colum">
          <BaseSelect :label="$t('location')" v-model="fLocation" :lstData="lstLocation" item-text="TEXT" item-value="PK"
            :text_all="$t('all')" />
        </v-col>
        <v-col :cols="colum">
          <BaseSelect :label="$t('report_list')" v-model="selectedReport" :lstData="lstReport" item-text="TEXT"
            item-value="CODE"></BaseSelect>
        </v-col>
        <v-col :cols="colum">
          <BaseButton icon_type="print" medium :btn_text="$t('print')" @onclick="onPrintReport()" />
        </v-col>
      </v-row>
    </template>

    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView ref="grdMaster" :header="[
        { dataField: 'STATUS', caption: $t('STATUS'), allowEditing: false, },
        { dataField: 'ITEM_GROUP', caption: $t('ITEM_GROUP'), allowEditing: false, visible: !display_sample, },
        { dataField: 'ITEM_NAME', caption: $t('ITEM_NAME'), allowEditing: false, visible: !display_sample, },
        { dataField: 'ASSET_CODE', caption: $t('ASET_CODE'), allowEditing: false, },
        { dataField: 'ASSET_NAME', caption: $t('ASSET_NAME'), allowEditing: false, },
        { dataField: 'UOM', caption: $t('UOM'), allowEditing: false, visible: !display_sample, },
        { dataField: 'SIZE', caption: $t('SIZE'), allowEditing: false, visible: !display_sample, },
        { dataField: 'WARRANTY_EXPRIRY', caption: $t('WARRANTY_EXPRIRY'), allowEditing: false, visible: !display_sample, },
        { dataField: 'DEPARTMENT', caption: $t('DEPARTMENT'), allowEditing: false, visible: !display_sample, },
        { dataField: 'PROJECT', caption: $t('PROJECT'), allowEditing: false, visible: !display_sample, },
        { dataField: 'LOCATION', caption: $t('LOCATION'), allowEditing: false, visible: !display_sample, },
        { dataField: 'VOUCHER', caption: $t('VOUCHER'), allowEditing: false, visible: !display_sample, },
        { dataField: 'CHARGER_NAME', caption: $t('CHARGER_NAME'), allowEditing: false, visible: !display_sample, },
        { dataField: 'REGISTER_DATE', caption: $t('REGISTER_DATE'), allowEditing: false, dataType: 'date', visible: !display_sample, },
        { dataField: 'BUY_DATE', caption: $t('BUY_DATE'), allowEditing: false, dataType: 'date', visible: !display_sample, },
        { dataField: 'START_DATE', caption: $t('START_DATE'), allowEditing: false, dataType: 'date', visible: !display_sample, },
        { dataField: 'END_DATE', caption: $t('END_DATE'), allowEditing: false, visible: !display_sample, },
        { dataField: 'AMOUNT', caption: $t('AMOUNT'), allowEditing: false, visible: !display_sample, },
        { dataField: 'SERIAL', caption: $t('SERIAL'), allowEditing: false, visible: !display_sample, },
        { dataField: 'ASSET_MODEL', caption: $t('ASSET_MODEL'), allowEditing: false, visible: !display_sample, },
        { dataField: 'BRAND', caption: $t('BRAND'), allowEditing: false, visible: !display_sample, },
        { dataField: 'ASSET_TYPE', caption: $t('ASSET_TYPE'), allowEditing: false, visible: !display_sample, },
        { dataField: 'ASSET_PIC', caption: $t('ASSET_PIC'), allowEditing: false, visible: !display_sample, },
        { dataField: 'LABEL_PIC', caption: $t('LABEL_PIC'), allowEditing: false, visible: !display_sample, },
        { dataField: 'CHECK_DT', caption: $t('CHECK_DT'), allowEditing: false, dataType: 'date', visible: !display_sample, },
        { dataField: 'CHECK_STATUS', caption: $t('CHECK_STATUS'), allowEditing: false, visible: !display_sample, },
        { dataField: 'CHECKER', caption: $t('CHECKER'), allowEditing: false, visible: !display_sample, },
        { dataField: 'REMARK', caption: $t('REMARK'), allowEditing: false, visible: !display_sample, },
        { dataField: 'PK', caption: $t('pk'), allowEditing: false, visible: false, },
      ]" sel_procedure="lg_sel_96110020_NOCACHE" :filter_paras="[
  fDept,
  fItemGrp,
  fItem,
  fUseDateFROM,
  fUseDateTo,
  fasset,
  fStatus,
  fProject,
  fLocation,
]" :max_height="display_sample
  ? DataLayout.masterBodyHeight - 150
  : DataLayout.masterBodyHeight
  " @is_process="isProcessing = $event" @cellDblClick="masterCellDblClickData" @cellClick="masterCellDblClickData" />
    </template>

    <template v-slot:detailData="{ DataLayout }">
      <F961100201 ref="entry" v-model="selectpk" />
    </template>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";

import F961100201 from "@/pages/96/11/961100201";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    F961100201,
  },

  props: {
    //btn_type: null ⇔ default || icon || text
    display_sample: {
      type: Boolean,
      default: false,
    },

    __main__: {
      type: Boolean,
      default: true,
    },
  },

  data: () => ({
    fCompanyPK: null,
    fDept: null,
    fItemGrp: null,
    fItem: null,
    fUseDateFROM: null,
    fUseDateTo: null,

    fasset: null,
    fStatus: null,
    fProject: null,
    fLocation: null,
    selectedReport: null,

    lstCompany: [],
    lstDept: [],
    lstItemGrp: [],
    lstItem: [],
    lstStatus: [],
    lstProject: [],
    lstLocation: [],
    lstReport: [],

    selectpk: null,
    colum: 2,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  mounted() {
    this.bodyInnit();

    if (this.display_sample == true) {
      this.colum = 6;
    } else {
      this.colum = 2;
    }
  },

  watch: {
    fCompanyPK(value) {
      this.loadDept();
    },
    fItemGrp(val) {
      this.loadItems();
    },
  },

  methods: {
    async bodyInnit() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      const dso2 = {
        type: "list",
        selpro: "LG_SYS_SEL_ITEM_GRP",
        para: ["90"],
      };
      this.lstItemGrp = await this._dsoCall(dso2, "select", false);
      this.lstReport = [
        { CODE: "01", TEXT: this.$t('list_of_property_info') },
        { CODE: "02", TEXT: this.$t('list_of_property_info_qrcode') },
      ];

      this.isProcessing = false;

      if (this.lstItemGrp.length > 0) {
        this.fItemGrp = this.lstItemGrp[0].PK;
        this.loadItems();
      }

      if (this.lstCompany.length > 0) {
        this.fCompanyPK = this.lstCompany[0].PK;
        this.loadDept();
      }

      this.getListCodes();
    },

    async loadDept() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "list",
        selpro: "LG_SYS_SEL_DEPT",
        para: param,
      };
      this.lstDept = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadItems() {
      this.isProcessing = true;
      let param = [this.fItemGrp];
      const dso = {
        type: "list",
        selpro: "LG_SYS_SEL_ITEM",
        para: param,
      };
      this.lstItem = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["LGPR1020", "LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.lstStatus = lstCommoncode[0];
      this.lstStorageType = lstCommoncode[1];
    },

    masterCellDblClickData(obj) {
      let data = obj.data
      try {
        if (this.__main__ == true) {
          this.$refs.masterLayout.showDetail();
        }
        this.$nextTick(() => {
          this.selectpk = data.PK;
        });
        this.$emit("selectpk", data.PK);
      } catch { }
    },

    async onPrintReport() {
      if (this.selectedReport == "01")
        this.$refs.grdMaster.exportToExcelDefault();
      else {
        let p_param = [this.fDept, this.fItemGrp, this.fItem, this.fUseDateFROM, this.fUseDateTo, this.fasset, this.fStatus, this.fProject, this.fLocation,];
        let doc = {};
        let report_path = "report/96/11/961100201_label_sticker.docx";
        let report_extension = ".docx";
        let report_name = "961100201_label_sticker_" + this.user.USER_ID + ".docx";

        doc = {
          KEY: "",
          proc: "lg_sel_96110020_NOCACHE",
          params: p_param,

        };

        if (!report_path) {
          this.showNotification("danger", this.$t("please_select_report"), "", 4000);
          return;
        }

        this.isProcessing = true;
        let res = null;
        if (report_extension === ".xlsx") {
          res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
        } else {
          res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, doc: JSON.stringify(doc), reporttype: "word" } });
        }
        //console.log("report:" + report_name + "- result: " + res)
        if (res && res.size > 0) {
          this._ExcelSaveAs(res, report_name);
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
        }
        this.isProcessing = false;
      }

    },

  },
};
</script>

<style></style>
