<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="py-0 px-1" v-resize="onResize">
  <v-row dense align="stretch" justify="space-between">
    <v-col cols="4">
      <v-card id="panelSearch" outlined class="mb-2">
        <v-row align="center" class="px-2">
          <v-container fluid class="">
            <v-row dense align="center" justify="space-between">
              <v-col cols="4">
                <BaseInput v-model="txt_Group_Id" :label="$t('group_id')" @keyPressEnter="onSearchMaster()" />
              </v-col>
              <v-col cols="4">
                <BaseInput v-model="txt_Group_Nm" :label="$t('group_nm')" @keyPressEnter="onSearchMaster()" />
              </v-col>
              <v-col cols="4">
                <div class="d-flex align-center justify-end">
                  <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearchMaster()" />
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-row>
      </v-card>
      <v-card :height="gridHeight">
        <BaseGridView ref="grdTags" :header="grdMasterHeader" sel_procedure="mes_sel_mebs020_tag_groups" :multiselect="true" :headertype="1" :filter_paras="[txt_Group_Id, txt_Group_Nm]" :height="gridHeight" upd_procedure="mes_upd_mebs020_update_tag_groups" :editable="true" @cellClick="cellClick" :update_paras="[ '_rowstatus', 'PK', 'group_id', 'group_nm', 'remark', 'step_size', ]" />
      </v-card>
    </v-col>
    <v-col cols="8">
      <v-card id="panelSearch" outlined class="mb-2">
        <v-row align="center" class="px-2">
          <v-container fluid class="">
            <v-row dense align="center" justify="space-between">
              <v-col cols="2">
                <BaseInput v-model="mstData.group_id" :label="$t('group_id')" />
              </v-col>
              <v-col cols="2">
                <BaseInput v-model="mstData.group_nm" :label="$t('group_nm')" />
              </v-col>
              <v-col cols="2">
                <BaseInput v-model="mstData.remark" :label="$t('remark')" />
              </v-col>
              <v-col cols="2">
                <BaseInput v-model="mstData.step_size" :label="$t('step_size')" />
              </v-col>
              <v-col cols="3">
                <div class="d-flex align-center justify-end">
                  <BaseButton btn_type="icon" icon_type="new" :btn_text="$t('new')" :disabled="false" @onclick="onAddMaster()" />
                  <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onSaveMaster()" />
                  <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onDeleteMaster()" />
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-row>
      </v-card>

      <v-card :height="gridHeight">
        <v-row align="center" class="px-2">
          <v-container fluid class="">
            <v-row dense align="center" justify="space-between">
              <v-col cols="8"> </v-col>

              <v-col cols="4">
                <div class="d-flex align-center justify-end">
                  <!-- <BaseButton
                            btn_type="icon"
                            icon_type="search"
                            :btn_text="$t('search')"
                            :disabled="false"
                            @onclick="onSearch()"
                          /> -->
                  <BaseButton btn_type="icon" icon_type="new" :btn_text="$t('new')" :disabled="false" @onclick="onAddDetail()" />
                  <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onSaveDetail()" />
                  <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onDeleteDetail()" />
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-row>

        <BaseGridView ref="grdTaglists" :header="grdDetailHeader" sel_procedure="mes_sel_mebs020_select_tag_groups_detail" :multiselect="true" :headertype="1" :filter_paras="[mstData.group_id]" :height="gridHeight" upd_procedure="mes_upd_mebs020_update_tag_groups_detail" :editable="true" :update_paras="[ 'pk', 'order_d', 'group_id_d', 'tag_id_d', 'use_yn', 'tags_pk', 'groups_pk', ]" />
      </v-card>
    </v-col>
  </v-row>
  <dynamic-dialog ref="refDynamicDialog" :companyPK="lstCompany" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :selectionmode="selectionmode" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="callBackDynamicDialog"></dynamic-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    DynamicDialog: () => import("@/components/dialog/DynamicDialog_B"),
  },
  /*############### data ##########################*/
  data: () => ({
    txt_Group_Id: "",
    txt_Group_Nm: "",
    mstData: null,
    mstPara: [],
    lstTags: "",
    lstTagsData: [],
    tagListS: [],

    //dynamicDialog
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    selectionmode: "",
    moreParas: null,
    autoSearch: false,
    multiSelectMode: false,
  }),
  /*############### created #######################*/
  created() {
    this.getTagsLst();
    this.initMasterData();
    this.initMasterPara();
  },
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this.formContainerHeight - 100;
    },
    masterContainerHeight() {
      return (this.formContainerHeight - 60) / 7;
    },
    grdMasterHeader() {
      return [{
          field: "pk",
          width: 80,
          title: "pk",
          alignment: "center",
        },
        {
          field: "group_id",
          width: 150,
          title: "group_id",
          alignment: "center",
        },
        {
          field: "group_nm",
          width: 150,
          title: "group_nm",
          alignment: "center",
        },
        {
          field: "remark",
          width: 150,
          title: "remark",
          alignment: "center",
        },
      ];
    },
    grdDetailHeader() {
      return [{
          field: "order_d",
          width: 50,
          title: "order",
          alignment: "center",
          type: "number",
          allowEditing: true,
        },
        {
          field: "tag_id",
          width: 180,
          title: "tag_id",
          alignment: "center",
        },
        {
          field: "tag_nm",
          width: 180,
          title: "tag_nm",
          alignment: "center",
        },
        {
          field: "standard",
          width: 150,
          title: "standard",
          alignment: "center",
          type: "number",
        },
        {
          field: "s_min",
          width: 150,
          title: "s_min",
          alignment: "center",
          type: "number",
        },
        {
          field: "s_max",
          width: 150,
          title: "s_max",
          alignment: "center",
          type: "number",
        },
        {
          field: "alarm_min",
          width: 150,
          title: "alarm_min",
          alignment: "center",
          type: "number",
        },
        {
          field: "alarm_max",
          width: 150,
          title: "alarm_max",
          alignment: "center",
          type: "number",
        },
        {
          field: "min",
          width: 150,
          title: "filter_min",
          alignment: "right",
          type: "number",
          formatFloat: 2,
        },
        {
          field: "max",
          width: 150,
          title: "filter_max",
          alignment: "right",
          type: "number",
          formatFloat: 2,
        },
        {
          field: "colour",
          width: 100,
          title: "colour",
          alignment: "center",
        },
        {
          field: "uom",
          width: 100,
          title: "uom",
          alignment: "center",
        },
        {
          field: "group_id_d",
          width: 100,
          title: "group_id_d",
          alignment: "center",
        },
        {
          field: "tag_id_d",
          width: 100,
          title: "tag_id_d",
          alignment: "center",
        },
        {
          field: "tags_pk",
          width: 100,
          title: "tags_pk",
          alignment: "center",
        },
        {
          field: "groups_pk",
          width: 100,
          title: "groups_pk",
          alignment: "center",
        },
      ];
    },
  },
  /*############### mounted #######################*/
  mounted() {},

  /*############### methods #######################*/
  methods: {
    async getTagsLst() {
      const result = await this._callProcedure("mes_sel_mebs020_select_tags_id", [""]);

      if (result.length > 0) {
        this.lstTagsData = result;
        this.lstTags = result[0].VAL;
      }
    },
    onAddDetail() {
      //this.$refs.grdTaglists.addRow();

      this.dynamicHeader = this.BuildDynamicHeader();
      this.dialogTitle = this.$t("tag_selection");
      this.codeLabel = this.$t("tag_id");
      this.nameLabel = this.$t("tag_nm");
      this.procedure = "mes_sel_mebs020_select_tags_all";
      (this.selectionmode = "checkbox"), (this.moreParas = null);
      this.autoSearch = false;
      this.multiSelectMode = true;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },
    BuildDynamicHeader() {
      let header = [];

      header = [{
          field: "pk",
          width: 50,
          title: "pk",
          alignment: "center",
        },
        {
          field: "tag_id",
          width: 180,
          title: "tag_id",
          alignment: "center",
          allowEditing: true,
        },
        {
          field: "tag_nm",
          width: 150,
          title: "tag_nm",
          alignment: "center",
          allowEditing: true,
        },
        {
          field: "vers",
          width: 60,
          title: "version",
          alignment: "center",
        },
        {
          field: "standard",
          width: 150,
          title: "standard",
          alignment: "center",
          type: "number",
          formatFloat: 2,
          allowEditing: true,
        },
        {
          field: "s_min",
          width: 150,
          title: "s_min",
          alignment: "center",
          type: "number",
          formatFloat: 2,
          allowEditing: true,
        },
        {
          field: "s_max",
          width: 150,
          title: "s_max",
          alignment: "center",
          type: "number",
          formatFloat: 2,
          allowEditing: true,
        },
        {
          field: "alarm_min",
          width: 150,
          title: "alarm_min",
          alignment: "center",
          type: "number",
          formatFloat: 2,
          allowEditing: true,
        },
        {
          field: "alarm_max",
          width: 150,
          title: "alarm_max",
          alignment: "center",
          type: "number",
          formatFloat: 2,
          allowEditing: true,
        },
        {
          field: "min",
          width: 150,
          title: "filter_min",
          alignment: "right",
          type: "number",
          formatFloat: 2,
        },
        {
          field: "max",
          width: 150,
          title: "filter_max",
          alignment: "right",
          type: "number",
          formatFloat: 2,
        },
        {
          field: "colour",
          width: 100,
          title: "colour",
          alignment: "center",
          allowEditing: true,
        },
        {
          field: "remark",
          width: 200,
          title: "remark",
          alignment: "center",
          allowEditing: true,
        },
        {
          field: "uom",
          width: 100,
          title: "uom",
          alignment: "center",
          allowEditing: true,
        },
      ];
      return header;
    },
    callBackDynamicDialog(item) {
      let selectedRows = item;
      let max_order = Math.max.apply(
        Math,
        this.tagListS.map(function (o) {
          return o.order_d;
        })
      );
      if (max_order == -Infinity) {
        max_order = 0;
      }
      // // To find those in 1 NOT in 2:
      let result = selectedRows.filter(
        (o1) => !this.tagListS.some((o2) => o1.tag_id === o2.tag_id)
      );
      setTimeout(() => {
        for (let i = 0; i < result.length; i++) {
          const element = result[i];
          this.$refs.grdTaglists.addRow({
            order_d: (max_order += 1),
            tag_id: element.tag_id,
            tag_nm: element.tag_nm,
            standard: element.standard,
            s_min: element.s_min,
            s_max: element.s_max,
            alarm_min: element.alarm_min,
            alarm_max: element.alarm_max,
            min: element.min,
            max: element.max,
            colour: element.colour,
            uom: element.uom,
            tags_pk: element.pk,
            groups_pk: this.mstData.PK,
            group_id_d: this.mstData.group_id,
            tag_id_d: element.tag_id,
          });
        }
      }, 100);
    },
    onSaveDetail() {
      let requireCol = ["order_d"];
      let validate = this.$refs.grdTaglists.onCheckValid(requireCol);
      if (validate) {
        this.$refs.grdTaglists.saveData();
      }
    },
    onDeleteDetail() {
      this.$refs.grdTaglists.onSetMarkedDelete(true);
    },
    async cellClick(data) {
      let selectedData = data.data;

      this.mstData.PK = selectedData.pk;
      this.mstData._rowstatus = "";
      const groupDetail = await this._callProcedure(
        "mes_sel_mebs020_tag_groups_refetch",
        [this.mstData.PK]
      );
      this.mstData.group_id = groupDetail[0].group_id;
      this.mstData.group_nm = groupDetail[0].group_nm;
      this.mstData.remark = groupDetail[0].remark;
      this.mstData.step_size = groupDetail[0].step_size;

      this.$refs.grdTaglists.loadData();
      setTimeout(() => {
        this.tagListS = this.$refs.grdTaglists.getData();
      }, 200);
    },

    clearInput() {
      this.mstData._rowstatus = "i";
      this.mstData.pk = "";
      this.mstData.group_id = "";
      this.mstData.group_nm = "";
      this.mstData.remark = "";
      this.mstData.step_size = "";
    },
    onSearchMaster() {
      this.$refs.grdTags.loadData();
    },
    onAddMaster() {
      if (this.mstData._rowstatus == "i") {
        alert("now you can register new");
      } else {
        this.$refs.grdTaglists.setDataSource([])
        this.clearInput();
      }
    },
    onDeleteMaster() {
      this.$refs.grdTags.onSetMarkedDelete(true);
      this.mstData._rowstatus = "d";
    },
    async onSaveMaster() {
      if (this.mstData._rowstatus !== "i" && this.mstData._rowstatus !== "d") {
        this.mstData._rowstatus = "u";
      }

      const dso = {
        type: "control",
        selpro: "mes_sel_mebs020_tag_groups_refetch",
        updpro: "mes_upd_mebs020_update_tag_groups",
        para: [this.mstData.PK],
        elname: this.mstPara,
        data: this.mstData,
      };
      let row = await this._dsoCall(dso, "update", true);

      if (row) {
        this.mstData = {
          ...row,
        };
      }
      this.onSearchMaster();
    },
    initMasterData() {
      this.mstData = {
        _rowstatus: "",
        PK: "",
        group_id: "",
        group_nm: "",
        remark: "",
        step_size: "",
      };
    },
    initMasterPara() {
      this.mstPara = ["_rowstatus", "PK", "group_id", "group_nm", "remark", "step_size"];
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
