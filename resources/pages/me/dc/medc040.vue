<template>
  <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
      <v-col md="4">
        <v-row class="pt-1" dense>
          <v-col md="9">
           <BaseSelect :label="$t('item_group')" v-model="modelSearch.P_TCO_ITEMGRP_PK" :lstData="itemGroupList" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')"/>
          </v-col>
          <v-col md="3" class="d-flex justify-end">
            <BaseCheckbox :label="$t('map_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_MAP_YN" />           
          </v-col> 
          <v-col md="9">
            <BaseInput v-model="modelSearch.P_ITEM" :label="$t('item')"  />							
          </v-col>
          <v-col md="3" class="d-flex justify-end">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearchGrd0')"/>                                   
          </v-col>
          <v-col md="12">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail00"                   
                  sel_procedure="LG_SEL_MEDC040_0_NOCACHE"
                  upd_procedure=""
                  select_mode="Single"
                  :auto_load="false"
                  :max_height="this.windowHeight * 0.76"
                  @cellClick="onCellCickGrdDetail00" 
                  :filter_paras="[
                        this.modelSearch.P_TCO_ITEMGRP_PK,
                        this.modelSearch.P_ITEM,
                        this.modelSearch.P_MAP_YN,
                    ]"                   
                  :update_paras="[
                      'PK'
                    ]"
                  :header="[  
                    {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false },
                    {dataField: 'SEQ',caption: this.$t('no'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },
                    {dataField: 'LASTEST_VERSION',caption: this.$t('lastest_version'), allowEditing: false },
                    {dataField: 'LASTEST_UPDATED_DATE',caption: this.$t('lastest_updated_date'), allowEditing: false,dataType:'date' },
                    {dataField: 'TLG_IT_ITEM_PK',caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false }
                  ]"           
                />				
          </v-col>
        </v-row>
      </v-col>
      <v-col md="8">
        <v-row class="pt-1" dense>
          <v-col md="6">
            <BaseInput v-model="P_ITEM" :label="$t('item')" readonly/>
          </v-col>
          <v-col md="6" class="d-flex justify-end">
            <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew1')"/>
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete1')"/>
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing"  @onclick="onClickButton('btnUnDelete1')"/>
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave1')"/>
          </v-col>
          <v-col md="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetail01"
              sel_procedure="LG_SEL_MEDC040_1_NOCACHE"
              upd_procedure="LG_UPD_MEDC040_1"
              select_mode="MultipleHideBox"
              :auto_load="false"
              :max_height="limitHeightGrd"
              @cellClick="onCellCickGrdDetail01"
              @row-updated="onRowUpdateGrdDetail01"
              :filter_paras="[
                  this.P_ITEM_PK,
                ]"
              :update_paras="[
                  'PK','TLG_IT_ITEM_PK','SEQ','VER','USE_YN','APPLY_FROM_DT','APPLY_TO_DT',
                ]"
              :header="[
                {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false },
                {dataField: 'TLG_IT_ITEM_PK',caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },
                {dataField: 'SEQ',caption: this.$t('no'), allowEditing: false },
                {dataField: 'VER',caption: this.$t('version'), allowEditing: false },
                {dataField: 'UPD_DT',caption: this.$t('updated_date'), allowEditing: false, dataType:'date' },
                {dataField: 'UPD_BY',caption: this.$t('updated_by'), allowEditing: false },
                {dataField: 'USE_YN',caption: this.$t('active_yn'), allowEditing: true, dataType:'checkbox'},
                {dataField: 'APPLY_FROM_DT',caption: this.$t('apply_from_date'), allowEditing: true, dataType:'date' },
                {dataField: 'APPLY_TO_DT',caption: this.$t('apply_to_date'), allowEditing: true, dataType:'date' },
                {dataField: 'TLG_PB_WORK_PROCESS_PK',caption: 'TLG_PB_WORK_PROCESS_PK', allowEditing: false, visible: false },
                {dataField: 'SPECIAL_COMMENT',caption: 'SPECIAL_COMMENT', allowEditing: false, visible: false },
                {dataField: 'DESCRIPTION',caption: 'DESCRIPTION', allowEditing: false, visible: false },
                {dataField: 'CODE_CONDITION_1',caption: 'CODE_CONDITION_1', allowEditing: false, visible: false },
                {dataField: 'DESCRIPTION_CONDITION_1',caption: 'DESCRIPTION_CONDITION_1', allowEditing: false, visible: false },
                {dataField: 'CODE_CONDITION_2',caption: 'CODE_CONDITION_2', allowEditing: false, visible: false },
                {dataField: 'DESCRIPTION_CONDITION_2',caption: 'DESCRIPTION_CONDITION_2', allowEditing: false, visible: false },
                {dataField: 'CODE_CONDITION_3',caption: 'CODE_CONDITION_3', allowEditing: false, visible: false },
                {dataField: 'DESCRIPTION_CONDITION_3',caption: 'DESCRIPTION_CONDITION_3', allowEditing: false, visible: false },
              ]"
            />
          </v-col>
        </v-row>
        <v-card class="pa-3" v-show="showAttached">
        <v-row class="pt-1" dense>
          <v-col md="12" class="d-flex align-center">
            <b>{{$t('standard_wi_info')}}</b>
          </v-col> 
          <v-col md="6">
            <BaseSelect :label="$t('work_process')" v-model="P_TLG_PB_WORK_PROCESS_PK" :lstData="workProcessList" item-text="WP_NAME" item-value="PK" :text_all="$t('none')" />
          </v-col> 
          <v-col md="2">
            <BaseInput v-model="P_CODE_CONDITION_1" :label="$t('code condition 1')"/>
          </v-col> 
          <v-col md="4">
            <BaseInput v-model="P_DESCRIPTION_CONDITION_1" :label="$t('description condition 1')"/>
          </v-col> 
          <v-col md="6">
            <BaseInput v-model="P_SPECIAL_COMMENT" :label="$t('special_comment')"/>
          </v-col> 
          <v-col md="2">
            <BaseInput v-model="P_CODE_CONDITION_2" :label="$t('code condition 2')"/>
          </v-col> 
          <v-col md="4">
            <BaseInput v-model="P_DESCRIPTION_CONDITION_2" :label="$t('description condition 2')"/>
          </v-col> 
          <v-col md="6">
            <BaseInput v-model="P_DESCRIPTION" :label="$t('remark')"/>
          </v-col> 
          <v-col md="2">
            <BaseInput v-model="P_CODE_CONDITION_3" :label="$t('code condition 3')"/>
          </v-col> 
          <v-col md="4">
            <BaseInput v-model="P_DESCRIPTION_CONDITION_3" :label="$t('description condition 3')"/>
          </v-col>
          <v-col md="12" class="d-flex justify-end">
            <BaseButton icon_type="add_new" :btn_text="$t('attached_file')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew2')"/>
            <BaseButton icon_type="download" :btn_text="$t('download_file')" :disabled="isProcessing" @onclick="onClickButton('btnDownloadFile')" v-show="false"/>
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete2')"/>           
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing"  @onclick="onClickButton('btnUnDelete2')"/>
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave2')"/>
            <BaseButton icon_type="preview" :btn_text="$t('preview')" :disabled="isProcessing" @onclick="onClickButton('btnPDFPreview')"/>
          </v-col>
          <v-col md="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetail02"                   
              sel_procedure="SYS_SEL_WI_REGISTER_ITEM_ATTACH"
              upd_procedure="SYS_UPD_WI_REGISTER_ITEM_ATTACH"
              select_mode="MultipleHideBox"
              :auto_load="false"
              :max_height="limitHeightGrd"
              :filter_paras="[
                this.P_TLG_WI_REGISTER_ITEM_PK,
              ]"
              :update_paras="[
                'PK',
                'PRIORITY_NUM',
                'DESCRIPTION',
              ]"
              :header="[  
                {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false},
                {dataField: 'FILE_NAME',caption: this.$t('file_name'), allowEditing: false},
                {dataField: 'UPLOAD_DT',caption: this.$t('upload_date'), allowEditing: false, dataType:'date'},
                {dataField: 'PRIORITY_NUM',caption: this.$t('priority'), allowEditing: true, dataType: 'number'},
                {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true},
              ]"           
            />				
          </v-col>
        </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-file-input ref="refFile" prepend-icon="mdi-paperclip" :label="$t('attach_file')" @change="changeFile" v-model="file" v-show="false"/>
    <AttachmentsDialog ref="refAttachments" table_name="TSH_MATCHING_SAMPLE_FILE" :P_TLG_WI_REGISTER_ITEM_PK="this.P_TLG_WI_REGISTER_ITEM_PK"/>
    <ViewPDFDialog ref="refViewPDF"/>
	</v-container>
</template>

<script>
import moment from 'moment';

export default {
	layout: "default",
	middleware: "user",
	components: {
    AttachmentsDialog: () => import("@/components/dialog/AttachmentsDialog"),
    ViewPDFDialog: () => import("@/components/dialog/ViewPDFDialog"),
  },
	data: () => ({
    showAttached: false,
    itemGroupList: [],
    workProcessList: [],
    P_ITEM_PK: null,
    P_ITEM: null,
    P_TLG_WI_REGISTER_ITEM_PK: null,
    P_TLG_PB_WORK_PROCESS_PK: null,
    P_SPECIAL_COMMENT: null,
    P_DESCRIPTION: null,
    P_CODE_CONDITION_1: null,
    P_DESCRIPTION_CONDITION_1: null,
    P_CODE_CONDITION_2: null,
    P_DESCRIPTION_CONDITION_2: null,
    P_CODE_CONDITION_3: null,
    P_DESCRIPTION_CONDITION_3: null,

    modelSearch:{
      P_TCO_ITEMGRP_PK: null,
      P_ITEM: null,
      P_MAP_YN: 'N',
    },

    file: null,
    proc: "SYS_INS_WI_REGISTER_ITEM_ATTACH",
    folder: "File",
	}),
	async created() {
    this.getCommonCode();
  },

  watch: {
    P_TLG_WI_REGISTER_ITEM_PK(val){
      if (val){
        this.showAttached = true;
      }
      else{
        this.showAttached = false;
      }
    }
  },
	computed: {
    user() { return this.$store.getters["auth/user"] },
		limitHeightGrd() { return this.windowHeight * 0.28 },
	},
	mounted() {
  },
	methods: {
    onCellCickGrdDetail00(_event){
      this.P_ITEM_PK = _event.data.PK;
      this.P_ITEM = _event.data.ITEM_CODE + " - " + _event.data.ITEM_NAME;
      
      if(this._hasValue(this.P_ITEM_PK) ){
        this.$refs.grdDetail01.loadData();
        this.P_TLG_WI_REGISTER_ITEM_PK = null;
      }
    },

    onCellCickGrdDetail01(_event){
      if(!this.$refs.grdDetail01.getDataSource().filter(data => data._rowstatus != "").length){
        this.P_TLG_WI_REGISTER_ITEM_PK = _event.data.PK;
        this.P_TLG_PB_WORK_PROCESS_PK = _event.data.TLG_PB_WORK_PROCESS_PK;
        this.P_SPECIAL_COMMENT = _event.data.SPECIAL_COMMENT;
        this.P_DESCRIPTION = _event.data.DESCRIPTION;
        this.P_CODE_CONDITION_1 = _event.data.CODE_CONDITION_1;
        this.P_DESCRIPTION_CONDITION_1 = _event.data.DESCRIPTION_CONDITION_1;
        this.P_CODE_CONDITION_2 = _event.data.CODE_CONDITION_2;
        this.P_DESCRIPTION_CONDITION_2 = _event.data.DESCRIPTION_CONDITION_2;
        this.P_CODE_CONDITION_3 = _event.data.CODE_CONDITION_3;
        this.P_DESCRIPTION_CONDITION_3 = _event.data.DESCRIPTION_CONDITION_3;
        this.onClickButton("btnSearchGrd2");
      }
      else{
        this.P_TLG_WI_REGISTER_ITEM_PK = null;
      }
    },

    onRowUpdateGrdDetail01(_event){
      this.P_TLG_WI_REGISTER_ITEM_PK = null;
    },

		async onClickButton(obj) {
      switch (obj) {
        case "btnSearchGrd0":          
            this.$refs.grdDetail00.loadData() ;
          break; 
        case "btnAddNew1":
          this.$refs.grdDetail01.addRowStruct({
            TLG_IT_ITEM_PK:  this.$refs.grdDetail00.getSelectRowsData()[0].PK,
            SEQ:  this.$refs.grdDetail01.getDataSource().length + 1,
            VER:  this.$refs.grdDetail01.getDataSource().length + 1,
            UPD_DT:  moment(new Date()).format("YYYYMMDD"),
            UPD_BY:  this.user.USER_NAME,
            USE_YN:  "Y",
            APPLY_FROM_DT:  moment(new Date()).format("YYYYMMDD"),
            APPLY_TO_DT:  "",
          });
          break;
        case "btnDelete1":
            this.$refs.grdDetail01.deleteRows();  
          break;
        case "btnUnDelete1":
            this.$refs.grdDetail01.unDeleteRows();  
          break;  
        case "btnSave1":
          if(this.P_TLG_WI_REGISTER_ITEM_PK){
            await this._dsoCall({type: "process", updpro: "LG_UPD_MEDC040_2", para: [
              this.P_TLG_WI_REGISTER_ITEM_PK,
              this.P_TLG_PB_WORK_PROCESS_PK,
              this.P_SPECIAL_COMMENT,
              this.P_DESCRIPTION,
              this.P_CODE_CONDITION_1,
              this.P_DESCRIPTION_CONDITION_1,
              this.P_CODE_CONDITION_2,
              this.P_DESCRIPTION_CONDITION_2,
              this.P_CODE_CONDITION_3,
              this.P_DESCRIPTION_CONDITION_3,
            ]}, "update", false).then((res) => {
              if(res.length){
              }
              else{
                this.showNotification("danger", this.$t("warning"), this.$t("save_failed"), 100);
              }
            });
          }
          else{
            this.$refs.grdDetail01.saveData();
          }
          break;
        case "btnSearchGrd2":
            this.$refs.grdDetail02.loadData();
          break;
        case "btnAddNew2":
          this.$refs.refFile.$refs.input.click();
          break;
        case "btnDelete2":
            this.$refs.grdDetail02.deleteRows();
          break;
        case "btnUnDelete2":
            this.$refs.grdDetail02.unDeleteRows();
          break;
        case "btnSave2":
          this.$refs.grdDetail02.saveData();
          break;
        case "btnDownloadFile":
          this.$refs.grdDetail02.getSelectRowsData().forEach((entry) => {
            saveAs(new Blob([new Uint8Array(entry.FILE_CONTENT.data)], {type: "application/octet-stream",}), [entry.FILE_NAME]);
          });
          break;
        case "btnPDFPreview":
          if(this.$refs.grdDetail02.getSelectRowsData().length){
            this.$refs.refViewPDF.urlPDF = window.URL.createObjectURL(new Blob([new Uint8Array(this.$refs.grdDetail02.getSelectRowsData()[0].FILE_CONTENT.data)], {type: "application/pdf",}));
            this.$refs.refViewPDF.dialogIsShow = true;
          }
          break;
      }
		},

    async changeFile(file) {
      if (file == "" || file == "undefined") {
        return;
      }
      this.file = file;
      const formData = new FormData();
      formData.append("file", this.file);
      formData.append("proc", this.proc);
      formData.append("folder", this.folder);
      formData.append("para", JSON.stringify([
        null, //tes_file_pk,
        null, //table_name,
        null, //master_table,
        this.P_TLG_WI_REGISTER_ITEM_PK,
      ]));

      const res = await this.$axios({
        method: "post",
        url: "/dso/uploadfile2",
        data: formData,
      });


      console.log(res);

      if (res.data.data) {
        this.file = null;
        this.onClickButton("btnSearchGrd2");
      }
    },

    async getCommonCode() {
        this.itemGroupList = await this._getItemGroup();
        this.workProcessList = await this._getWorkProcess();
    },
      
	},
}
</script>
