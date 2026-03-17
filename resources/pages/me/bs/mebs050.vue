<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="2" class="d-flex align-end">
      <b>{{ $t("none_work_type_group") }}</b>
    </v-col>
    <v-col md="4">
      <BaseInput v-model="txtMaster" :label="$t('code/name')" />
    </v-col>
    <v-col md="6" class="d-flex justify-end">
      <BaseButton icon_type="search" @onclick="onAction('searchMaster')" />
      <BaseButton icon_type="new" @onclick="onAction('newMaster')" />
      <BaseButton icon_type="delete" @onclick="onAction('deleteMaster')" />
      <BaseButton icon_type="save" @onclick="onAction('saveMaster')" />
    </v-col>
    <v-col md="12">
      <BaseGridView ref="grdMaster" :headertype="1" :setting="false" :height="limitHeightGrd" @cellClick="cellClickMaster" sel_procedure="LG_SEL_MEBS050_M_NOCACHE" upd_procedure="LG_UPD_MEBS050_M" :filter_paras="[txtMaster]" :update_paras="['PK', 'SEQ', 'GRP_ID', 'GRP_NAME', 'GRP_FNAME', 'GRP_LNAME', 'USE_YN', 'TYPE', 'DESCRIPTION']" :header="[
                        { field: 'PK', title: 'PK', editable: false, visible: false },
                        { field: 'SEQ', title: this.$t('seq'), width: '5%', editable: true },
                        { field: 'GRP_ID', title: this.$t('none_work_group_id'), width: '10%', editable: true },
                        { field: 'GRP_NAME', title: this.$t('none_work_group_name'), width: '20%', editable: true },
                        { field: 'GRP_FNAME', title: this.$t('none_work_group_fname'), width: '20%', editable: true },
                        { field: 'GRP_LNAME', title: this.$t('none_work_group_lname'), width: '10%', editable: true },
                        { field: 'USE_YN', title: this.$t('use_yn'), width: '5%', editable: true, type: 'checkbox' },
                        { field: 'TYPE', title: this.$t('type'), width: '5%', editable: true },
                        { field: 'DESCRIPTION', title: this.$t('description'), width: '15%', editable: true },
                      ]" />
    </v-col>
    <v-col md="2" class="d-flex align-end">
      <b>{{ $t("none_work_type") }}</b>
    </v-col>
    <v-col md="4">
      <BaseInput v-model="txtDetail" :label="$t('code/name')" />
    </v-col>
    <v-col md="2">
    </v-col>
    <v-col md="4" class="d-flex justify-end">
      <BaseButton icon_type="setting" :btn_text="$t('color_setting')" @onclick="onAction('colorSetting')" />
      <v-spacer></v-spacer>
      <BaseButton icon_type="search" @onclick="onAction('searchDetail')" />
      <BaseButton icon_type="new" @onclick="onAction('newDetail')" />
      <BaseButton icon_type="delete" @onclick="onAction('deleteDetail')" />
      <BaseButton icon_type="save" @onclick="onAction('saveDetail')" />
    </v-col>
    <v-col md="12">
      <BaseGridView ref="grdDetail" :headertype="1" :setting="false" :height="limitHeightGrd" sel_procedure="LG_SEL_MEBS050_D_NOCACHE" upd_procedure="LG_UPD_MEBS050_D" :filter_paras="[masterPK, txtDetail]" :update_paras="['PK', 'TLG_PR_NONE_WORK_TYPE_GRP_PK', 'SEQ', 'NONE_WORK_TYPE_ID', 'NONE_WORK_TYPE_NAME', 'NONE_WORK_TYPE_FNAME', 'NONE_WORK_TYPE_LNAME', 'USE_YN', 'ERP_NONE_WORK_CODE', 'DESCRIPTION']" :header="[
                        { field: 'PK', title: 'PK', editable: false, visible: false },
                        { field: 'TLG_PR_NONE_WORK_TYPE_GRP_PK', title: 'TLG_PR_NONE_WORK_TYPE_GRP_PK', editable: false, visible: false },
                        { field: 'SEQ', title: this.$t('seq'), width: '5%', editable: true },
                        { field: 'NONE_WORK_TYPE_ID', title: this.$t('none_work_type_id'), width: '10%', editable: true },
                        { field: 'NONE_WORK_TYPE_NAME', title: this.$t('none_work_type_name'), width: '20%', editable: true },
                        { field: 'NONE_WORK_TYPE_FNAME', title: this.$t('none_work_type_fname'), width: '15%', editable: true },
                        { field: 'NONE_WORK_TYPE_LNAME', title: this.$t('none_work_type_lname'), width: '15%', editable: true },
                        { field: 'USE_YN', title: this.$t('use_yn'), width: '5%', editable: true, type: 'checkbox' },
                        {
                          field: 'ERP_NONE_WORK_CODE', title: this.$t('erp_none_work_type'), width: '15%', editable: true,
                          lookup: {
                            dataSource: this.lstERPNoneWorkType,
                            valueExpr: 'CODE',
                            displayExpr: 'NAME',
                          },
                        },
                        { field: 'DESCRIPTION', title: this.$t('description'), width: '15%', editable: true },
                      ]" />
    </v-col>
  </v-row>
  <SeqSettingDialog ref="seqSettingDialog" :seqSetingList="seqSetingList" />
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    SeqSettingDialog: () => import("@/components/part/me/ca/meca230/SeqSettingDialog"),
  },
  data: () => ({
    masterPK: null,
    txtMaster: null,
    txtDetail: null,
    noneWorkTypeList: [],
    seqSetingList: [],
    lstERPNoneWorkType: [],
  }),
  async created() {
    this.getListCodes();
  },

  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd() {
      return this.windowHeight * 0.38;
    },
  },
  mounted() {},
  methods: {
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['LGPC0301'], this.user.TCO_COMPANY_PK);
      this.lstERPNoneWorkType = lstCommoncode[0];
      this.lstERPNoneWorkType.unshift({ CODE: "", NAME: "" });
    },
    async onAction(action) {
      switch (action) {
        case "searchMaster":
          this.$refs.grdMaster.loadData();
          break;
        case "searchDetail":
          this.$refs.grdDetail.loadData();
          break;
        case "saveMaster":
          this.$refs.grdMaster.saveData();
          break;
        case "saveDetail":
          this.$refs.grdDetail.saveData();
          break;
        case "deleteMaster":
          if (this.$refs.grdDetail.getDataSource().length) {
            this.showNotification("danger", this.$t("please_delete_all_detail_data_before_deleting_master"));
          } else {
            this.$refs.grdMaster.deleteRows();
          }
          break;
        case "deleteDetail":
          this.$refs.grdDetail.deleteRows();
          break;
        case "newMaster":
          this.$refs.grdMaster.addRowStruct({
            SEQ: this.$refs.grdMaster.getDataSource() ? Math.max.apply(Math, this.$refs.grdMaster.getDataSource().map(o => o.SEQ)) + 1 : 0,
            USE_YN: "Y",
          });
          break;
        case "newDetail":
          this.$refs.grdDetail.addRowStruct({
            SEQ: this.$refs.grdDetail.getDataSource().length ? Math.max.apply(Math, this.$refs.grdDetail.getDataSource().map(o => o.SEQ)) + 1 : 1,
            TLG_PR_NONE_WORK_TYPE_GRP_PK: this.masterPK,
            USE_YN: "Y",
          });
          break;
        case "colorSetting":
          await this.getNoneWorkTypeList();
          this.$refs.seqSettingDialog.dialogIsShow = true;
          break;
      }
    },

    cellClickMaster(data) {
      if (data && data.data._rowstatus != "i") {
        this.masterPK = data.data.PK;
        this.onAction("searchDetail");
      }
    },

    async getNoneWorkTypeList() {
      this.noneWorkTypeList = [
        ...(await this._callProcedure("LG_SEL_ALL_NONE_WORK_TYPE_NOCACHE", [""])),
      ];
      if (this.noneWorkTypeList.length) {
        this.seqSetingList = this.noneWorkTypeList.map((item, idx) =>
          item ? {
            VALUE: idx + 1,
            NAME: (idx + 1).toString()
          } : {}
        );
        this.seqSetingList.push({
          VALUE: "",
          NAME: "OTHERS"
        });
      }
    },
  },
};
</script>
