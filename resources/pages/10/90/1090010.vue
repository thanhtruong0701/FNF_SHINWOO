<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-form lazy-validation ref="entryForm" v-model="formIsValid">
    <v-row no-gutters>
        <v-col cols="12" :lg="search_yn ? 4 : 0" class="px-1 py-1" v-show="search_yn">
            <v-card outlined tile class="h-100">
                <v-row no-gutters>
                    <v-col cols="12" lg="4">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('document_type')" :lstData="lstDocumentTypeSearch" v-model="selectedDocumentType" class="px-1 py-1"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('document_status')" :lstData="lstDocumentStatusSearch" v-model="selectedDocumentStatus" class="px-1 py-1"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('doc_no')"  v-model="selectedDocNo"  @keyPressEnter="onSearch"   ></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters align="center">
                    <v-col cols="12" lg="4">
                        <BaseDatePicker  v-model="selectedFromDate" outlined  :label="$t('doc_from')" class="px-1 py-1" ></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="4" >
                        <BaseDatePicker  v-model="selectedToDate" outlined  :label="$t('doc_to')" class="px-1 py-1" ></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="4" >
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                        </v-row>
                    </v-col>
                </v-row>

                <v-row no-gutters>
                    <BaseGridView ref="idGrid" 
                        :editable="false" :headertype="1"
                        :height="limitHeight" @cellDblClick="cellDblClick"
                        :header="header" :label-right="$t('double_click_to_show_document')"
                    ></BaseGridView>
                </v-row>
            </v-card>
        </v-col>
        <v-col cols="12" :lg="search_yn ? 8 : 12" class="px-1 py-1">
            <v-card outlined tile class="h-100">
                <v-row no-gutters align="center">
                    <v-col cols="12" lg="4" class="px-1 py-1">
                        <GwFlexBox justify="space-between" :noWrap="true">
                            <BaseButton btn_type="icon" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn=!search_yn" />
                            <BaseButton btn_type="icon" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="search_yn=!search_yn" />
                        </GwFlexBox>
                    </v-col>
                    <v-col cols="12" lg="4" class="px-1 py-1" align="center" justify="center">
                       <span class="text-h6 red--text font-weight-bold">{{ $t('document_information') }}</span>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <GwFlexBox justify="end" :noWrap="true">
                            <BaseButton btn_type="default"  icon_type="add" :btn_text="$t('add')"      @onclick="onProcessConfirm('ADD_NEW', onAdd)" />
                            <BaseButton btn_type="default"  icon_type="save" :btn_text="$t('save')"          @onclick="onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isDisableSave"/>
                            <BaseButton btn_type="default"  icon_type="delete" :btn_text="$t('delete')"          @onclick="onProcessConfirm('DELETE', onDelete)" v-bind:disabled.sync="isDisableDelete"/>
                        </GwFlexBox>
                    </v-col>
                </v-row>
                <v-divider></v-divider>
                <v-row no-gutters align="center">
                    <v-col cols="12" lg="3">
                        <BaseSelect outlined  class="px-1 py-1" item-value="CODE" item-text="NAME" :label="$t('doc_type')" :lstData="lstDocumentType" v-model="data.DOC_TYPE"  ></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3">
                        <BaseInput  :outlined="true" class="px-1 py-1"   :label="$t('doc_no')" v-model="data.DOC_NO" :rules="validationRule.nameRules" ></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="3">
                        <BaseInput  :outlined="true" class="px-1 py-1"   :label="$t('doc_name')" v-model="data.DOC_NAME" :rules="validationRule.nameRules" ></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="3">
                        <BaseDatePicker class="px-1 py-1" v-model="data.DOC_DT" outlined  :label="$t('doc_date')"  style="width: 100% !important" default :clearable="false"></BaseDatePicker>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12" lg="12">
                        <BaseTextarea :outlined="true" :label="$t('description')" rows="4" v-model="data.DESCRIPTION" no-resize class="px-1 py-1">  </BaseTextarea>
                    </v-col>
                </v-row>
                <v-divider></v-divider>
                <v-row no-gutters  align="center" justify="start">
                    <v-col cols="12" lg="6" class="px-1 py-1">
                       <span class="text-h6 red--text font-weight-bold">{{ $t('version_list') }}</span>
                    </v-col>
                    <v-col cols="12" lg="6">
                        <GwFlexBox justify="end" :noWrap="true" class="px-1 py-1"> 
                            <BaseButton btn_type="default"  icon_type="preview" :btn_text="$t('preview')"          @onclick="onPreviewVersion" v-bind:disabled.sync="isDisablePreviewVersion"/>
                            <BaseButton btn_type="default"  icon_type="attachment" :btn_text="$t('upload')"      @onclick="onUploadVersion" v-bind:disabled.sync="isDisableUploadVersion"/>
                            <BaseButton btn_type="default"  icon_type="approve" :btn_text="$t('approve')"          @onclick="onProcessConfirm('APPROVE', onApproveVersion)" v-bind:disabled.sync="isDisableApproveVersion"/>
                            <BaseButton btn_type="default"  icon_type="cancel" :btn_text="$t('cancel')"          @onclick="onProcessConfirm('CANCEL', onCancelVersion)" v-bind:disabled.sync="isDisableCancelVersion"/>
                            <BaseButton btn_type="default"  icon_type="save" :btn_text="$t('save')"          @onclick="onProcessConfirm('SAVE', onSaveVersion)" v-bind:disabled.sync="isDisableSaveVersion"/>
                            <BaseButton btn_type="default"  icon_type="delete" :btn_text="$t('delete')"          @onclick="onProcessConfirm('DELETE', onDeleteVersion)" v-bind:disabled.sync="isDisableDeleteVersion"/>
                        </GwFlexBox>
                    </v-col>
                </v-row>

                <BaseGridView ref="idGrid2" 
                    :editable="true" :headertype="1"
                    :height="limitHeight-150" @cellClick="cellClickVersion"
                    :header="header2"
                ></BaseGridView>
    
            </v-card>
        </v-col>
    </v-row>
    </v-form>

    <input type="file" accept="application/pdf" v-show="false" ref="file" @change="selectedFile" /> 
    <GwLoading :visible="showLoading" />
    <ViewPDFDialog :urlPDF="urlPDF" ref="viewPdf"></ViewPDFDialog>
  </v-container>  
</template> 





<script>
import moment from "moment";
import ViewPDFDialog from '@/components/dialog/ViewPDFDialog.vue';
export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        ViewPDFDialog
    },

    data: () => ({
        urlPDF: null,
        showLoading:false,
        selectedCompany:null,
        search_yn: true,
        formIsValid:undefined,
        selectedDocumentType:null,
        selectedDocumentStatus:null,
        selectedFromDate:null,
        selectedToDate: null,
        selectedDocNo:null,
        data:{ },
        selectedVersion:null,


        file: null,
        fileSave: null,
        fileName:"",
        pk: 0,

        lstDocumentType: [],
        lstDocumentTypeSearch: [],
        lstDocumentStatus: [],
        lstDocumentStatusSearch: [],
        header:[],
        header2:[],

        dsoSearch:{
            type: 'grid',
            selpro: 'hr_sel_1090010_doc_m_list',
        },

        dsoMain:{
          type: 'control',
          selpro: 'hr_sel_1090010_doc_m',
          updpro: 'hr_upd_1090010_doc_m',
          elname: [
            '_rowstatus', 'PK', 'DOC_NO', 'DOC_NAME', 'DOC_DT', 'DOC_TYPE', 'DESCRIPTION'
          ]
        },

        dsoVersion:{
          type: 'grid',
          selpro: 'hr_sel_1090010_doc_d',
          updpro: 'hr_upd_1090010_doc_d',
          elname: [
            '_rowstatus', 'PK', 'DOC_NO', 'DOC_NAME', 'FROM_DT', 'TO_DT', 'DESCRIPTION', 'SIGN_BACK_YN', 'AGREE_MSG', 'AGREE_MSG_VIE'
          ]
        },

        dsoVersionPreview:{
          type: 'grid',
          selpro: 'hr_pro_1090010_doc_d_preview',
        },

        dsoApproveVersion: {
            type: 'process',
            updpro: 'hr_pro_1090010_doc_d_approve',
        }
    }),

    computed:
    {
        user: function()
        {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight * 3 / 4 < 400 ? 400 : this.windowHeight * 3 / 4;
        },
        isDisableSave(){
            if(this.isProcessing) return true;
            //return this.data.PK ? false : true;
        },
        isDisableDelete(){
            if(this.isProcessing) return true;
           // return this.data.PK ? false : true;
        },
        isDisableApproveVersion(){
            if(this.isProcessing) return true;
            return this.data.PK ? false : true;
        },
        isDisableCancelVersion(){
            if(this.isProcessing) return true;
            return this.data.PK &&  this.selectedVersion?.STATUS == '10' ? false : true;
        },
        isDisableSaveVersion(){
            if(this.isProcessing) return true;
            return this.data.PK ? false : true;
        },
        isDisableDeleteVersion(){
            if(this.isProcessing) return true;
            return this.data.PK ? false : true;
        },
        isDisableUploadVersion(){
            if(this.isProcessing) return true;
            return this.data.PK ? false : true;
        },
        isDisablePreviewVersion(){
            if(this.isProcessing) return true;
            return this.selectedVersion?.DOC_NAME ? false : true;
        },
    },

    created() {
      this.prepareCommonData();
    },
   
    methods: {
        initOject(){
            this.data = this._initObject(this.dsoMain.elname);
            this.data.PK = null;
            this.data.DOC_DT = moment().format('YYYYMMDD');
            try {
                this.$refs.idGrid2.Clear();
            } catch{}
        },
        async prepareCommonData(){
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0316", "HR0317"];
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );

            this.lstDocumentType = listCommonCode[0];
            this.lstDocumentTypeSearch = [ {CODE: 'ALL', NAME: this.$t("select_all")} ,...listCommonCode[0]];
            this.lstDocumentStatus = listCommonCode[1];
            this.lstDocumentStatusSearch = [ {CODE: 'ALL', NAME: this.$t("select_all")} ,...listCommonCode[1]];

            this.header = [
                { title: ("doc_type"), field: "DOC_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstDocumentType},  fixed: true },
                { title: ("doc_no"), field: "DOC_NO", editable: false, type: "", width:100, fixed: true },
                { title: ("doc_name"), field: "DOC_NAME", editable: false, type: "", width: 100, fixed: true },
                { title: ("doc_dt"), field: "DOC_DT", editable: false, type: "date", width:100 },
                { title: ("version"), field: "VERSION", editable: false, type: "", width:100 },
                { title: ("description"), field: "DESCRIPTION", editable: false, type: "", width:300 },

                { title: ("_"), field: "PK", editable: false, type: "" , visible: false},
            ];


            this.header2 = [
                { title: ("doc_no"), field: "DOC_NO", editable: true, type: "", width: 100, fixed: true },
                { title: ("doc_name"), field: "DOC_NAME", editable: true, type: "", width: 100, fixed: true },
                { title: ("version"), field: "DOC_VERSION", editable: false, type: "", width:100, fixed: true },
                { title: ("from_dt"), field: "FROM_DT", editable: true, type: "date", width:100 },
                { title: ("to_dt"), field: "TO_DT", editable: true, type: "date", width:100 },
                { title: ("description"), field: "DESCRIPTION", editable: true, type: "", width:300 },
                { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstDocumentStatus}, width:100 },
                { title: ("sign_back_yn"), field: "SIGN_BACK_YN", editable: true, type: "boolean", width:100 },
                { title: ("file_name"), field: "FILE_NAME", editable: false, type: "", width:100 },

                { title: ("agree_msg"), field: "AGREE_MSG", editable: true, type: "", width:300 },
                { title: ("agree_msg_vie"), field: "AGREE_MSG_VIE", editable: true, type: "", width:300 },

                { title: ("_"), field: "PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "THR_DOC_COMMITMENT_M_PK", editable: false, type: "" , visible: false},
            ];

            this.initOject();
        },

        async onSearch(){
            this.dsoSearch.para = [this.selectedDocumentType, this.selectedDocNo, this.selectedDocumentStatus, this.selectedFromDate, this.selectedToDate];
            this.$refs.idGrid.onSearch(this.dsoSearch);
        },

        cellDblClick(data){
            this.data.PK = data.data.PK;
            this.getDocumentMaster();
        },

        cellClickVersion(data) {
            this.selectedVersion = data.data;
        },

        async getDocumentMaster(){
            this.dsoMain.para = [this.data.PK];
            const result = await this._dsoCall(this.dsoMain, 'select', false)
            if(result) {
                this.data = result;

                this.onSearchVersion();
            }
        },

        onAdd(){
            this.initOject();
        },

        async onUploadVersion(){
            if( this.selectedVersion?.PK != null ) {
                let uploadfile = () =>{
                    this.$refs.file.click();
                }
                await this.onProcessConfirm('UPLOAD_NEW', uploadfile);
            } else {
                this.$refs.file.click();
            }
        },

        selectedFile(event){
            const files = event.target.files;
            if(files[0] !== undefined) {
                const fr = new FileReader ();
                fr.readAsDataURL(files[0]);
                fr.addEventListener('load', () => {
                    this.file = fr.result;
                    this.fileSave = files[0];
                    this.fileName = this.fileSave.name;

                    this.onPushFile();
                });
            } 
        },

        async onPushFile(){
            this.showLoading = true;
            let params = [
                this.selectedVersion?.PK != null ? this.selectedVersion.PK : 0, //p_tes_file_pk
                'THR_DOC_COMMITMENT_D', //p_table_name
                '', //p_master_table
                this.data.PK //p_master_table_pk
            ];

            const fd = new FormData();
            fd.append('file', this.fileSave);
            fd.append('proc', 'hr_pro_1090010_upload_doc');
            fd.append('para', JSON.stringify(params));

            const res = await this.$axios({
                method: 'post',
                url: '/dso/uploadfile',
                data: fd
            });
            this.showLoading = false;

            if(res) {
                this.onSearchVersion();
            }
        },

        async onSave(){
            if(this.data) {
                if(this.$refs.entryForm.validate()) {
                    if(this.data.PK != null) {
                        this.data._rowstatus = 'u';
                    } else {
                        this.data._rowstatus = 'i';
                    }

                    this.formIsValid = true;

                    this.dsoMain.para = [this.data.PK];
                    this.dsoMain.data = this.data;
                    const result = await this._dsoCall(this.dsoMain, 'update', true)
                    if(result) {
                        this.data.PK = result.PK;
                        this.getDocumentMaster();
                        this.onSearch();
                    }
                }
            }
        },

        async onDelete() {
            if(this.data.PK) {
                this.data._rowstatus ='d';
                this.dsoMain.para = [this.data.PK];
                this.dsoMain.data = this.data;

                const result = await this._dsoCall(this.dsoMain, 'update', true)
                if(result) {
                    this.initOject();
                    this.onSearch();
                }
            }
            
        },

        async onSearchVersion(){
            this.dsoVersion.para = [this.data.PK];
            this.$refs.idGrid2.onSearch(this.dsoVersion);
        },

        async onSaveVersion(){
            this.dsoVersion.para = [this.data.PK];
            this.$refs.idGrid2.onSave(this.dsoVersion);
        },

        async onApproveVersion(){
            if( this.selectedVersion?.PK != null ) {
                this.dsoApproveVersion.para = [this.selectedVersion.PK, 'CONFIRM'];

                const result = await this._dsoCall(this.dsoApproveVersion, 'process', true);
                if(result) {
                    this.selectedVersion = null;
                    this.onSearchVersion();
                }
            } else {
                this.showNotification("warning", this.$t("please_select_version_to_approve"));
            }
            
        },

        async onCancelVersion(){
            if( this.selectedVersion?.PK != null ) {
                this.dsoApproveVersion.para = [this.selectedVersion.PK, 'CANCEL'];

                const result = await this._dsoCall(this.dsoApproveVersion, 'process', true);
                if(result) {
                    this.selectedVersion = null;
                    this.onSearchVersion();
                }
            } else {
                this.showNotification("warning", this.$t("please_select_version_to_cancel"));
            }
            
        },

        onDeleteVersion(){
            this.dsoVersion.para = [this.data.PK];
            this.$refs.idGrid2.onDelete(this.dsoVersion);
        },
        
        async onPreviewVersion(){
            if( this.selectedVersion?.PK != null ) {
                this.dsoVersionPreview.para = [this.selectedVersion.PK];
                this.showLoading = true;
                const result = await this._dsoCall(this.dsoVersionPreview, 'select', false);
                if(result) {
                    let res = result[0];
                    var base64String = "data:application/pdf;base64," +this._arrayBufferToBase64(res.DATA.data);
                    this.urlPDF = base64String;

                    this.$refs.viewPdf.dialogIsShow = true;
                }
                this.showLoading = false;
            } else {
                this.showNotification("warning", this.$t("please_select_version_to_preview"));
            }
        },
    } 


  }
</script>
