<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters v-show="true">
    <v-col md="4" class="pa-1 py-0">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="pt-2">
          <v-col md="4" class="px-2 py-1">
            <BaseInput :label="$t('revision_no')" v-model="txtRevisionNo" />
          </v-col>
          <v-col md="4" class="px-2 py-1" align="right">
            <BaseSelect :label="$t('Revision_YN')" v-model="cboRevision" :lstData="lstRevision" item-text="PK" item-value="TEXT" :text_all="$t('all')" />
          </v-col>
          <v-col md="4" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdItem01')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="4" class="px-2 py-1" align="right">
            <BaseSelect :label="$t('Item_Group')" v-model="cboItemGroup" :lstData="lstItemGroup" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
          </v-col>
          <v-col md="8" class="px-2 py-1">
            <BaseInput :label="$t('item')" v-model="txtItemSearch01" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdItem01" sel_procedure="lg_sel_4010010_1" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="heightGrdItem" @cellClick="onCellCickgrdItem01" :filter_paras="[txtRevisionNo, cboRevision, cboItemGroup, txtItemSearch01]" :update_paras="[]" 
            :header="headerLeft" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col md="8" class="pa-1">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="pt-2">
          <v-col md="5" class="px-2 py-1">
            <BaseInput :label="$t('Biz_Partner')" v-model="txtPartner" />
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseSelect :label="$t('Active_YN')" v-model="cboActiveYN" :lstData="lstRevision" item-text="PK" item-value="TEXT" :text_all="$t('all')" />
          </v-col>
          <v-col md="5" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onAddNew('grdMapp01')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveMap('grdMapp01')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete('grdMapp01')" />
              <BaseButton icon_type="undelete" :btn_text="$t('Un_delete')" :disabled="isProcessing" @onclick="onUnDelete('grdMapp01')" />

            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="px-2 py-1">
            <BaseInput :label="$t('Item_Name')" v-model="txtItemName" readonly />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdMapp01" sel_procedure="lg_sel_4010010_2" upd_procedure="lg_upd_4010010_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrdMapp" @cellDblClick="onCellDblCick01" @setDataSource="onAfterLoadGrid('grdMapp01')" :filter_paras="[txtItem_PK, txtPartner, cboActiveYN]" 
            :update_paras="[ 'SEQ', 'PARTNER_NAME', 'MODEL', 'REVISION_NO', 'REASON', 'ATT_FILE', 'DESCRIPTION', 'REVISION_DT', 'REVISION_BY', 'APPLY_FROM_DT', 'APPLY_TO_DT', 'ACTIVE_YN', 'TLG_ITEM_PARNER_REV_PK', 'TCO_BUSPARTNER_PK', 'TLG_IT_ITEM_PK' ]" 
            :header="headerRight" />

          </v-col>
        </v-row>
      </v-card>
    </v-col>

  </v-row>
  <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
  <upload-files-dialog ref="refFilesUploadDialog" :obj="objSend" />
</v-container>
</template>

<script>
import PartnerDialog from '@/components/dialog/PartnerDialog';
import UploadFilesDialog from  '@/components/dialog/upload-files-dialog';
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    PartnerDialog,
		UploadFilesDialog

  },

  data: () => ({
		objSend:{
			tableName: "TLG_RO_M",
			selPro:"CW_SEL_4010010_POP01_1",
			updPro1:"CW_UPD_4010010_POP01_1",
			updPro2:"CW_UPD_4010010_POP01_2"
		},
    headerLeft: [],
    headerRight: [],
    lstItemGroup: [],
    lstRevision: [],

    cboItemGroup: "",
    cboRevision: "",
    txtRevisionNo: "",
    txtItemSearch01: "",

    txtItem_PK: "",
    txtItemName: "",
    txtPartner: "",
    cboActiveYN: "",

    txtRefresh: 0,
    rowDblClickData: {}
  }),

  mounted() {
    this.onResize();
  },

  created() {
    /*TODO: */
    this.LG_LST_FREEITEM_DIALOG(["ITEMGRP", this.user.TCO_COMPANY_PK, this.user.PK, '']);
    this.lstRevision.unshift({ PK: "Y", TEXT: "Y" }, { PK: "N", TEXT: "N" });
    this.initHeader()
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdItem() {
      return this.windowHeight * 0.75
    },
    heightGrdMapp() {
      return this.windowHeight * 0.75
    },
    heightLeft() {
      return this.windowHeight * 0.85
    },
  },

  watch: {

  },
  methods: {
    initHeader(){
      this.headerLeft = [
        { dataField: 'ITEM_CODE', caption: this.$t('ITEM_CODE'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('ITEM_NAME'), allowEditing: false },
        { dataField: 'UOM', caption: this.$t('UOM'), allowEditing: false },
        { dataField: 'REVISION_NO', caption: this.$t('REVISION_NO'), allowEditing: false },
      ]
      this.headerRight = [
        { dataField: 'SEQ', caption: this.$t('SEQ'), allowEditing: true },
        { dataField: 'PARTNER_NAME', caption: this.$t('PARTNER_NAME'), allowEditing: false },
        { dataField: 'MODEL', caption: this.$t('MODEL'), allowEditing: true },
        { dataField: 'REVISION_NO', caption: this.$t('REVISION_NO'), allowEditing: true },
        { dataField: 'REASON', caption: this.$t('REASON'), allowEditing: true },
        { dataField: 'ATT_FILE', caption: this.$t('ATT_FILE'), allowEditing: false },
        { dataField: 'DESCRIPTION', caption: this.$t('REMARK'), allowEditing: true },
        { dataField: 'REVISION_DT', caption: this.$t('REVISION_DT'), allowEditing: false, dataType: 'date', bgColor: 'CCCCCC' },
        { dataField: 'REVISION_BY', caption: this.$t('REVISION_BY'), allowEditing: false, bgColor: 'CCCCCC' },
        { dataField: 'APPLY_FROM_DT', caption: this.$t('APPLY_FROM_DT'), allowEditing: true, dataType: 'date' },
        { dataField: 'APPLY_TO_DT', caption: this.$t('APPLY_TO_DT'), allowEditing: true, dataType: 'date' },
        { dataField: 'ACTIVE_YN', caption: this.$t('ACTIVE_YN'), allowEditing: true, dataType: 'checkbox', },
        { dataField: 'TLG_ITEM_PARNER_REV_PK', caption: this.$t('TLG_ITEM_PARNER_REV_PK'), allowEditing: false, visible: false, },
        { dataField: 'TCO_BUSPARTNER_PK', caption: this.$t('TCO_BUSPARTNER_PK'), allowEditing: false, visible: false, },
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('TLG_IT_ITEM_PK'), allowEditing: false, visible: false, },
      ]
    },
    onCellCickgrdItem01(e) {
      this.txtItem_PK = e.data.PK;
      this.txtItemName = e.data.ITEM_CODE + " - " + e.data.ITEM_NAME;
      this.onSearch('grdMapp01');

    },

    onCellDblCick01(e) {
      if (e.column.dataField === "PARTNER_NAME") {
        this.rowDblClickData = e.data;
        this.$refs.delitoDialog.dialogIsShow = true;
      } else if (e.column.dataField === "ATT_FILE") {
        if (!this._hasValue(e.data.TLG_ITEM_PARNER_REV_PK)) {
          return;
        }
        this.$refs.refFilesUploadDialog.dataGrid1 = [];
        this.$refs.refFilesUploadDialog.P_MASTER_PK = e.data.TLG_ITEM_PARNER_REV_PK;
        this.$refs.refFilesUploadDialog.isApprove = false;
        this.$refs.refFilesUploadDialog.dialogIsShow = true;
      }
    },

    callBackData(item) {
      if (item) {

        this.rowDblClickData.TCO_BUSPARTNER_PK = item.PK;
        this.rowDblClickData.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;

      }
    },

    onAfterLoadGrid(pos) {
      switch (pos) {
        case 'grdMapp01':
          if (this.txtRefresh == 1) {
            this.txtRefresh = 0;

          }
          break;

      }
    },
    //============================================
    onSearch(pos) {
      switch (pos) {
        case 'grdItem01':
          this.$refs.grdItem01.loadData();
          break;

          break;
        case 'grdMapp01':
          this.$refs.grdMapp01.loadData();
          break;

      }
    },
    //============================================
    onMSelect(obj) {
      let selectRows = 0;

    },
    //============================================
    onAddNew() {
      this.$refs.grdMapp01.addRowStruct({
        SEQ: this.$refs.grdMapp01.getDataSource().length + 1,
        PARTNER_NAME: "",
        MODEL: "",
        REVISION_NO: "",
        REASON: "",
        ATT_FILE: "",
        REVISION_DT: "",
        REVISION_BY: "",
        APPLY_FROM_DT: "",
        APPLY_TO_DT: "",
        ACTIVE_YN: "N",
        TLG_ITEM_PARNER_REV_PK: "",
        TCO_BUSPARTNER_PK: "",
        TLG_IT_ITEM_PK: this.txtItem_PK
      });
    },
    //============================================

    onDelete(p_obj) {
      let selectRows = 0;
      if (p_obj == 'grdMapp01') {
        selectRows = this.$refs.grdMapp01.getSelectRowsData().length;
        if (selectRows == 0) {
          return;
        }
        this.$refs.grdMapp01.getSelectRowsData().forEach(item => {
          if (!this._hasValue(item.PK)) {
            let insertRow = {};
            insertRow.PK = item.TCO_BUSPARTNER_PK;
            insertRow.PARTNER_ID = item.PARTNER_ID;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;

          }
        });
        this.$refs.grdMapp01.deleteRows();
      }

    },
    //==================================================
    onUnDelete(p_obj) {
      if (p_obj == 'grdMapp01') {
        this.$refs.grdMapp01.unDeleteRows();
      }

    },
    //===============================================
    onSaveMap(p_obj) {
      if (p_obj == 'grdMapp01') {
        this.txtRefresh = 1;
        this.$refs.grdMapp01.saveData();
      }

    },
    //============================================
    async LG_LST_FREEITEM_DIALOG(_param) {
      const dso = {
        type: 'list',
        selpro: 'LG_LST_FREEITEM_DIALOG_PROD',
        para: _param
      }
      switch (_param[0]) {
        case 'ITEMGRP':
          this.lstItemGroup = await this._dsoCall(dso, 'select', false);
          //this.lstItemGroup.unshift({CODEKEY: "", CODEDESC: "All"});
          if (this.lstItemGroup.length > 0) {
            this.cboItemGroup = this.lstItemGroup[0].CODEKEY;

            for (let i = 0; i < this.lstItemGroup.length; i++) {
              if (this.lstItemGroup[i].DEF_YN === "Y") {
                this.cboItemGroup = this.lstItemGroup[i].CODEKEY;
              }
            }
          }
          break;
      }
    }
  }
}
</script>
