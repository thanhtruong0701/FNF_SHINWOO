<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters class=" pl-2 pt-2">
    <v-col cols="6" class="pl-2">
      <v-card class="pa-0">
        <v-row dense>
          <v-col cols="12" class="pl-3">
            <div class="d-flex justify-end">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch_G1')" :disabled="isProcessing" />
              <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_G1')" :disabled="isProcessing" />
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_G1')" :disabled="isProcessing" />
              <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" @onclick="onClickButton('btnUnDelete_G1')" :disabled="isProcessing" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_G1')" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
        <v-row dense class="pl-5 pt-1">
          <v-col cols="4">
            <BaseInput outlined :label="$t('wh_id_name')" v-model="txtWH_ID_Name" />
          </v-col>
          <v-col cols="4" class="pl-3">
            <BaseSelect outlined :label="$t('grp_type')" v-model="lstTypeGrp" :lstData="typeTypeGrp" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row class="pl-4 pr-4 pt-1">
          <DataGridView ref="grdMater" :max_height="limitHeight_G1 - 80" :header="header1" sel_procedure="AC_SEL_6080030_1" :filter_paras="[ this.txtWH_ID_Name, this.lstTypeGrp ]" upd_procedure="AC_UPD_6080030_1" :update_paras="[ 'PK', 'CODE_TYPE_ID', 'CODE_TYPE_NM', 'USE_YN', 'DESCRIPTION', 'CD_GRP_MM', 'TYPE_GROUP', 'TAC_CODE_GROUP_RPT_PK', ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @cellClick="onRowClick" />
        </v-row>
      </v-card>
      <v-card class="pa-0">
        <v-row class="pl-5 pt-1">
          <v-col cols="8">
            <BaseInput outlined :label="$t('txt_acc_code')" v-model="txtAcc_Code" />
          </v-col>
          <v-col cols="4" align="right">
            <div class="d-flex justify-end">
              <BaseButton icon_type="process" :btn_text="$t('add')" @onclick="onClickButton('btnProcess_G2')" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
        <v-row class="pl-4 pr-4 pt-2">
          <DataGridView ref="grdACC" :max_height="limitHeight_G2" :header="header2" sel_procedure="AC_SEL_6080030_2" :filter_paras="[ this.MST_PK, this.lstTypeGrp, this.txtAcc_Code ]" upd_procedure="" :update_paras="[]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" />
        </v-row>
      </v-card>
    </v-col>
    <v-col cols="6" class="pl-5">
      <v-card class="pa-0">
        <v-row dense>
          <v-col cols="12" align="right">
            <div class="d-flex justify-end">
              <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_G3')" :disabled="isProcessing" />
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_G3')" :disabled="isProcessing" />
              <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" @onclick="onClickButton('btnUnDelete_G3')" :disabled="isProcessing" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_G3')" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
        <v-row class="pl-4 pr-4 pt-1">
          <DataGridView ref="grdMapping" :max_height="limitHeight_G3" :header="header3" sel_procedure="AC_SEL_6080030_3" :filter_paras="[ this.MST_PK ]" upd_procedure="AC_UPD_6080030_3" :update_paras="[ 'PK', 'TAC_CODE_GROUP_PK', 'TAC_ABACCTCODE_PK', 'AC_CD', 'AC_NM', 'USE_YN', 'DESCRIPTION' ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" />
        </v-row>
      </v-card>
      <v-card class="pa-0">
        <v-row dense>
          <v-col cols="12" align="right">
            <div class="d-flex justify-end">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch_G4')" :disabled="isProcessing" />
              <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_G4')" :disabled="isProcessing" />
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_G4')" :disabled="isProcessing" />
              <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" @onclick="onClickButton('btnUnDelete_G4')" :disabled="isProcessing" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_G4')" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
        <v-row class="pl-4 pr-4 pt-2">
          <DataGridView ref="grdReport" :max_height="limitHeight_G4" :header="header4" sel_procedure="AC_SEL_6080030_4" :filter_paras="[ this.MST_PK ]" upd_procedure="AC_UPD_6080030_4" :update_paras="[ 'PK', 'COL_SEQ', 'COL_NAME', 'CATEGORY', 'DESCRIPTION' ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" />
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import AccountDialog from "@/components/dialog/AccountDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    ConfirmDialog,
    AlertDialog,
    DatePicker,
    DateControl,
    NumberControl,
    AccountDialog,
  },
  /*############### data ##########################*/
  data: () =>
    ({
      header1: [],
      header2: [],
      header3: [],
      header4: [],
      from_date: "",
      to_date: "",
      //txt_budget_type     : "",
      lstBudgetType: "",
      txt_budget_name: "",
      //right
      mstData: {},
      mstParas: [],
      //grid 1
      txtWH_ID_Name: "",
      typeTypeGrp: [],
      lstTypeGrp: "",
      MST_PK: "", //pk grd 1
      type_Col_Rpt: [],
      //gird 2
      txtAcc_Code: "",
      //grid 4
      type_Category: [],

    }),
  /*############### created #######################*/
  async created() {
    this.getListCodes();
    this.initHeader()
  },
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeight_G1() {
      return this.windowHeight - 450
    },
    limitHeight_G2() {
      return this.windowHeight - 530
    },
    limitHeight_G3() {
      return this.windowHeight - 480
    },
    limitHeight_G4() {
      return this.windowHeight - 500
    },
  },
  /*############### mounted #######################*/
  mounted() {
    this.sel_Company = this.user.TCO_COMPANY_PK;
  },
  /*############### methods #######################*/
  methods: {
    initHeader(){
      this.header1 = [
        { dataField: 'CODE_TYPE_ID', caption: this.$t('code_id'), allowEditing: true, },
        { dataField: 'CODE_TYPE_NM', caption: this.$t('code_nm'), allowEditing: true, },
        { dataField: 'USE_YN', caption: this.$t('use_yn'), cellTemplate: 'checkbox', allowEditing: true, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, },
        { dataField: 'TAC_CODE_GROUP_RPT_PK', caption: this.$t('col_rpt'), lookup: { dataSource: this.type_Col_Rpt, displayExpr:'NAME', valueExpr: 'PK' }, }
      ]
      this.header2 = [
        { dataField: 'AC_CD', caption: this.$t('acc_cd'), },
        { dataField: 'AC_NM', caption: this.$t('acc_nm'), allowEditing: false },
        { dataField: 'AC_LNM', caption: this.$t('acc_lnm'), allowEditing: false },
        { dataField: 'AC_KNM', caption: this.$t('acc_fnm'), allowEditing: false }
    ]
      this.header3 = [
        { dataField: 'AC_CD', caption: this.$t('acc_cd'), allowEditing: false },
        { dataField: 'AC_NM', caption: this.$t('acc_nm'), allowEditing: false },
        { dataField: 'USE_YN', caption: this.$t('use_yn'), cellTemplate: 'checkbox', allowEditing: true, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true }
    ]
      this.header4 = [
        { dataField: 'COL_SEQ', caption: this.$t('col_seq'), },
        { dataField: 'COL_NAME', caption: this.$t('col_nm'), allowEditing: true },
        { dataField: 'CATEGORY', caption: this.$t('category'), allowEditing: true, lookup: { dataSource: this.type_Category, displayExpr:'NAME', valueExpr: 'PK' }, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true }
    ]
    },
    async getListCodes() {
      const commoncode = await this._getCommonCode2(
        ["ACT00002"],
        this.user.TCO_COMPANY_PK
      );
      this.typeTypeGrp = commoncode[0];

      //list col_rpt
      const dso_col_rpt_list = {
        type: 'list',
        selpro: 'SYS_SEL_LIST_CODEGRP',
        para: [this.user.PK]
      }
      this.type_Col_Rpt = await this._dsoCall(dso_col_rpt_list, 'select', false)

      //list Category
      const dso_cate_list = {
        type: 'list',
        selpro: 'SYS_SEL_LIST_CATEGORY',
        para: [this.user.PK]
      }
      this.type_Category = await this._dsoCall(dso_cate_list, 'select', false)
    },
    async onRowClick(item) {
      // console.log('[vng-154/dvg] > file: 6080030.vue > line 319 > onRowClick > item', item);
      this.MST_PK = item.data.PK;
      if (item.data != undefined && item.column.name != 'TAC_CODE_GROUP_RPT_PK') {
        this.MST_PK = item.data.PK;
        await this.$refs.grdACC.loadData();
        await this.$refs.grdMapping.loadData();
      }

      //await this.$refs.grdReport.loadData();
    },
    async onClickButton(obj) {
      switch (obj) {
        //Grid 1
        case 'btnOnSearch_G1':
          this.$refs.grdMater.loadData();
          break;
        case 'btnAddNew_G1':
          this.$refs.grdMater.reRender();
          this.$refs.grdMater.addRowStruct({
            PK: this._uniqueID(),
            CODE_TYPE_ID: "",
            CODE_TYPE_NM: "",
            USE_YN: "N",
            DESCRIPTION: "",
            CD_GRP_MM: '',
            TYPE_GROUP: this.lstTypeGrp,
            TAC_CODE_GROUP_RPT_PK: "",
          });
          break;
        case 'btnSave_G1':
          this.$refs.grdMater.saveData();
          break;
        case 'btnUnDelete_G1':
          this.$refs.grdMater.unDeleteRows();
          break;
        case 'btnDelete_G1':
          this.$refs.grdMater.deleteRows();
          break;
          //Grid 2
        case 'btnProcess_G2':
          console.log(this.$refs.grdACC);
          let data = this.$refs.grdACC.selectedDatas;
          for (let i = 0; i < data.length; i++) {
            this.$refs.grdMapping.addRowStruct({
              PK: null,
              TAC_CODE_GROUP_PK: this.MST_PK,
              TAC_ABACCTCODE_PK: data[i].PK,
              AC_CD: data[i].AC_CD,
              AC_NM: data[i].AC_NM,
              USE_YN: "Y",
              DESCRIPTION: null,

            });
          }
          this.$refs.grdACC.deleteRows3();
          break;
          //Grid 3
        case 'btnAddNew_G3':
          this.$refs.grdMapping.reRender();
          if (this.MST_PK != undefined && this.MST_PK != "") {
            this.$refs.accountDialog.dialogIsShow = true;
          } else {
            var MSG_ERR = "Pls_select_data_in_left_to_add_new_mapping!";
            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
            return;
          }
          break;
        case 'btnSave_G3':
          this.$refs.grdMapping.saveData();
          break;
        case 'btnUnDelete_G3':
          this.$refs.grdMapping.unDeleteRows();
          break;
        case 'btnDelete_G3':
          this.$refs.grdMapping.deleteRows();
          break;
          //Grid 4
        case 'btnOnSearch_G4':
          this.$refs.grdReport.loadData();
          break;
        case 'btnAddNew_G4':
          this.$refs.grdReport.reRender();
          const e = {};
          e.PK = "";
          e.COL_SEQ = "";
          e.COL_NAME = "";
          e.CATEGORY = "";
          e.DESCRIPTION = "";
          //e.TAC_CODE_GROUP_PK       =  this.MST_PK;
          this.$refs.grdReport.addRowStruct(e)
          break;
        case 'btnSave_G4':
          this.$refs.grdReport.saveData();
          break;
        case 'btnUnDelete_G4':
          this.$refs.grdReport.unDeleteRows();
          break;
        case 'btnDelete_G4':
          this.$refs.grdReport.deleteRows();
          break;
      }
    },
    handleReturnedAccount(item) {
      console.log(item);
      const e = {};
      e.PK = "";
      e.TAC_ABACCTCODE_PK = item.PK;
      e.AC_CD = item.AC_CD;
      e.AC_NM = item.AC_NM;
      e.USE_YN = "Y";
      e.DESCRIPTION = "";
      e.TAC_CODE_GROUP_PK = this.MST_PK;
      this.$refs.grdMapping.addRowStruct(e)
    },

    /*-------openDialog ---------------*/
  }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
