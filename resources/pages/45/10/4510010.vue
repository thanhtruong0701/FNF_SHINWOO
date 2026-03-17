<template>
  <v-container fluid class="px-0 pt-0">
    <v-row dense class="pt-1">
      <v-col md="2">
        <BaseSelect
          outlined
          :label="$t('doc_type')"
          :lstData="docTypes"
          v-model="docType"
          item-value="CODE"
          item-text="NAME"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="3">
        <BaseSelect
          outlined
          :label="$t('company')"
          v-model="selectedCompany"
          :lstData="companyList"
          item-text="TEXT"
          item-value="PK"
          @change="onChangeCompany1"
        />
      </v-col>
      <v-col md="3">
        <BaseSelect
          outlined
          :label="$t('biz_place')"
          v-model="lstBizPlace"
          :lstData="bizPlaceListS"
          item-text="TEXT"
          item-value="PK"
        />
      </v-col>
      <v-col md="4">
        <GwFlexBox justify="end">
          <BaseButton icon_type="search" @onclick="onClick('search')" />
          <BaseButton icon_type="new" @onclick="onClick('new')" />
          <BaseButton icon_type="delete" @onclick="onClick('delete')" />
          <BaseButton icon_type="save" @onclick="onClick('save')" />
        </GwFlexBox>
      </v-col>
    </v-row>
    <v-row dense>
      <v-col md="12">
        <BaseGridView
          ref="refGrdData"
          :setting="true"
          :height="limitHeight"
          :header="headerGrdData"
          @cellDblClick="onCellDblClick"
          @row-updated="onRowUpdated"
          sel_procedure="TSS_SEL_4510010_DOCTYPE_NOCACHE"
          upd_procedure="TSS_UPD_4510010_DOCTYPE"
          :filter_paras="[docType, lstSign, selectedCompany, lstBizPlace]"
          :update_paras="[
            'PK',
            'DOC_TYPE',
            'SIGN_SEQ',
            'THR_EMPLOYEE_PK_SIGN',
            'SIGNER_NAME',
            'NAME_IN_SIGN',
            'SIGNATURE_POSITION',
            'SIGNER_POSITION',
            'TCO_COMPANY_PK',
            'TCO_BUSPLACE_PK',
            'SIGN_YN',
            'DESCRIPTION',
            'POSITION_X',
            'POSITION_Y',
          ]"
        />
      </v-col>
    </v-row>
    <EmployeeDialog ref="refEmployee" @callBackData="callBackEmployee" :companyPK="selectedCompany" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },
  data: () => ({
    headerGrdData: [],
    docType: null,
    docTypes: [],
    lstSign: null,
    companyList: [],
    selectedCompany: null,
    lstBizPlace: null,
    bizPlaceListS: [],
    dataSearchList: {
      signList: [],
    },
  }),
  async created() {
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(["ESJS0010"], this.user.TCO_COMPANY_PK);

    this.docTypes = commoncode[0];

    this.initHeaderList();
  },
  mounted() {},
  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.7;
    },
  },
  methods: {
    async onClick(pos) {
      switch (pos) {
        case "search":
          this.$refs.refGrdData.loadData();
          break;
        case "new":
          this.$refs.refGrdData.addRow({
            // DOC_TYPE: this.docTypes[2].CODE,dfg
            DOC_TYPE: this.docType,
            SIGN_SEQ: "",
            SIGN_YN: "Y",
            TCO_COMPANY_PK: this.selectedCompany,
            TCO_BUSPLACE_PK: this.lstBizPlace,
          });
          break;
        case "delete":
          this.$refs.refGrdData.deleteRows();
          break;
        case "save":
          this.$refs.refGrdData.saveData();
          break;
      }
    },

    onCellDblClick({ column, data }) {
      if (column.datafield == "SIGNER_NAME" || column.datafield == "SIGNER_POSITION") {
        this.$refs.refEmployee.dialogIsShow = true;
      }
    },

    

    setPosition(payload) {
      let array = this.docTypes.find((item) => item.CODE == payload.DOC_TYPE);
      if (!array) {
        return;
      }
      this.$refs.refGrdData.onSet("POSITION_Y", array.VAL2, true, payload.visibleindex);

      switch (payload.SIGN_SEQ) {
        case 1:
          this.$refs.refGrdData.onSet("POSITION_X", array.VAL5, true, payload.visibleindex);
          break;
        case 2:
          this.$refs.refGrdData.onSet("POSITION_X", array.VAL6, true, payload.visibleindex);
          break;
        case 3:
          this.$refs.refGrdData.onSet("POSITION_X", array.VAL7, true, payload.visibleindex);
          break;
        case 4:
          this.$refs.refGrdData.onSet("POSITION_X", array.VAL8, true, payload.visibleindex);
          break;
        case 5:
          this.$refs.refGrdData.onSet("POSITION_X", array.VAL9, true, payload.visibleindex);
          break;
        case 6:
          this.$refs.refGrdData.onSet("POSITION_X", array.VAL10, true, payload.visibleindex);
          break;
      }
    },

    onRowUpdated(args, data, isUpdated) {
      if (args.datafield == "SIGN_SEQ") {
        this.$refs.refGrdData.onSet("SIGNATURE_POSITION", data.SIGN_SEQ, true, args.rowindex);
        this.setPosition(data);
      }
      if (args.datafield == "DOC_TYPE") {
        this.setPosition(data);
      }
    },

    callBackEmployee(data) {
      this.$refs.refGrdData.onSet("SIGNER_NAME", data.FULL_NAME);
      this.$refs.refGrdData.onSet("NAME_IN_SIGN", data.FULL_NAME);
      this.$refs.refGrdData.onSet("THR_EMPLOYEE_PK_SIGN", data.PK);
      this.$refs.refGrdData.onSet("SIGNER_POSITION", data.ORG_NM);

      // this.$refs.refGrdData.setCellSelected("SIGNER_NAME", data.FULL_NAME);
      // this.$refs.refGrdData.setCellSelected("NAME_IN_SIGN", data.FULL_NAME);
      // this.$refs.refGrdData.setCellSelected("THR_EMPLOYEE_PK_SIGN", data.PK);
      // this.$refs.refGrdData.setCellSelected("SIGNER_POSITION", data.ORG_NM);
    },

    async onChangeCompany1() {
      this.bizPlaceListS = [];
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_v2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceListS = await this._dsoCall(dso_bizplace_list, "select", false, "acntStyle");
      if (this.bizPlaceListS.length > 0) {
        this.lstBizPlace = this.bizPlaceListS[0].PK;
      }
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
        para: [this.user.PK],
      };
      const rows = await this._dsoCall(dso, "select", false, "acntStyle");
      if (rows.length > 0) {
        this.companyList = rows;
      } else {
        this.companyList = [];
      }
    },

    async initHeaderList() {
      this.headerGrdData = [
        {
          dataField: "DOC_TYPE",
          caption: this.$t("doc_type"),
          allowEditing: true,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.docTypes,
          },
          width: 150,
        },
        {
          dataField: "SIGN_SEQ",
          caption: this.$t("sign_seq"),
          allowEditing: true,
          width: 100,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "THR_EMPLOYEE_PK_SIGN",
          caption: this.$t("pk"),
          allowEditing: false,
          hidden: true
        },
        {
          dataField: "SIGNER_NAME",
          caption: this.$t("signer_name"),
          allowEditing: false,
          width: 200,
        },
        {
          dataField: "NAME_IN_SIGN",
          caption: this.$t("name_in_sign"),
          allowEditing: true,
          width: 200,
        },
        {
          dataField: "SIGNATURE_POSITION",
          caption: this.$t("signature_position"),
          allowEditing: true,
          width: 100,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "SIGNER_POSITION",
          caption: this.$t("signer_position"),
          allowEditing: false,
          width: 200,
        },

        {
          dataField: "POSITION_X",
          caption: this.$t("position_X"),
          allowEditing: true,
          width: 100,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "POSITION_Y",
          caption: this.$t("position_y"),
          allowEditing: true,
          width: 100,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "TCO_COMPANY_PK",
          caption: this.$t("tco_company"),
          allowEditing: true,
          width: 100,
          lookup: {
            displayExpr: "TEXT",
            valueExpr: "PK",
            dataSource: this.companyList,
          },
          hidden: true,
        },
        {
          dataField: "TCO_BUSPLACE_PK",
          caption: this.$t("tco_busplace"),
          allowEditing: true,
          width: 100,
          lookup: {
            displayExpr: "TEXT",
            valueExpr: "PK",
            dataSource: this.bizPlaceListS,
          },
          hidden: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          allowEditing: true,
          width: 150,
        },
        {
          dataField: "SIGN_YN",
          caption: this.$t("sign_yn"),
          allowEditing: true,
          dataType: "checkbox",
        },
      ];
    },
  },
};
</script>
