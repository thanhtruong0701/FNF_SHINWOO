<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >

    <v-row no-gutters>
        <v-col cols="12" :lg="search_yn ? 4 : 0" class="px-1 py-1" v-show="search_yn">
            <v-card outlined tile class="h-100">
                <v-row no-gutters>
                    <v-col cols="12" lg="4">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('document_type')" :lstData="lstDocumentTypeSearch" v-model="selectedDocumentType" class="px-1 py-1"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('sign_status')" :lstData="lstDocumentStatusSearch" v-model="selectedDocumentStatus" class="px-1 py-1"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('doc_no')"  v-model="selectedDocNo"   @keyPressEnter="onSearch" ></BaseInput>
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
                        :header="header" :label-right="$t('double_click_to_show_agreement')"
                    ></BaseGridView>
                </v-row>
            </v-card>
        </v-col>

        <v-col cols="12" :lg="search_yn ? 8 : 12" class="px-1 py-1">
            <v-card outlined tile class="h-100" >
                <base-wrapper :height="formContainerHeight*8/10" class="rounded-lg" style="border: 1px solid black">
                    <!-- <VuePdfEmbed :source="urlPDF" class="w-100" v-if="urlPDF!=null" /> -->
                     <vue-pdf-app :pdf="urlPDF" v-if="urlPDF!=null" ref="pdfApp" @pages-rendered="pdfRendered" :page-number="1"></vue-pdf-app>
                </base-wrapper>
                <span v-show="selectedVersion != null && selectedVersion['AGREE_MSG'] && isRendered">
                    <v-row no-gutters align="center" justify="center" >
                            <BaseCheckbox large v-model="selectedSignDocument"  true-value="Y" false-value="N" v-bind:disabled.sync="isDisabledSigned" class="black--text"/>
                            <span style="color: blue!important; font-weight: bold" class="text-h5">
                                {{ selectedVersion != null ? selectedVersion["AGREE_MSG"] : "" }}
                            </span>
                    </v-row>
                    <v-row no-gutters align="center" justify="center" >
                            <span style="color: black!important" class="text-h6">
                                <i>{{ selectedVersion != null ? selectedVersion["AGREE_MSG_VIE"] : "" }}</i>
                            </span>
                    </v-row>
                    <GwFlexBox align="center" justify="center" :noWrap="false" class="px-1 py-1">
                        <v-row no-gutters align="center" justify="center" >
                            <BaseButton btn_type="default" icon_type="submit" :btn_text="$t('submit')"      @onclick="onSubmit" v-bind:disabled.sync="isDisabledSigned" style="height: 40px"  />
                        </v-row>
                    </GwFlexBox>
                </span>
            </v-card>
        </v-col>
    </v-row>

    <GwLoading :visible="showLoading" />
  </v-container>  
</template> 





<script>
import moment from "moment";
import "vue-pdf-app/dist/icons/main.css";
export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        "vue-pdf-app": () => ({
            component: new Promise((res) => {
                return setTimeout(
                () => res(import(/* webpackChunkName: "vue-pdf-app" */ "vue-pdf-app")),
                4000
                );
            }),
            //loading: Loader,
        }),
    },

    data: () => ({
        urlPDF: null,
        showLoading:false,
        selectedCompany:null,
        search_yn:true,
        selectedDocumentType:null,
        selectedDocumentStatus:null,
        selectedFromDate:null,
        selectedToDate: null,
        selectedDocNo:null,
        selectedVersion:null,
        selectedRow:null,
        isRendered: false,
        isLastRow:false,
        pdfStorage: null,
        pdfPagesCount: null,

        header:[],
        lstDocumentTypeSearch: [],
        lstDocumentStatusSearch: [],
        lstEventStatus: [],
        


        selectedSignDocument:'N',

        dsoSearch:{
            type: 'grid',
            selpro: 'hr_sel_1090020_doc_sign_list',
        },

        dsoDocPreview: {
            type: 'grid',
            selpro: 'hr_pro_1090020_doc_d_preview',
        },

        dsoCountView: {
            type: 'process',
            updpro: 'hr_pro_1090020_doc_view_count',
        }, 

        dsoDocSign: {
            type: 'process',
            updpro: 'hr_pro_1090020_doc_sign',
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
        isDisabledSigned(){
            if(this.selectedVersion == null) return true;
            return (( this.urlPDF != null 
                        && this.isRendered
                        && this.isLastRow
                    ) && (this.selectedVersion?.SIGN_YN == "N" || !this.selectedVersion?.SIGN_YN )
            ) ? false : true;
        },
    },

    mounted(){
        
    },

    created() {
      this.prepareCommonData();
    },

    watch:{
        pdfStorage: {
            handler: function(newval, oldval) {
                if(newval.page == this.pdfPagesCount) {
                    this.isLastRow = true;
                } else {
                    this.isLastRow = false;
                }
            },
            deep: true
        },
    },
   
    methods: {
        async prepareCommonData(){
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0316", "HR0317", "HR0318"];
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );

            this.lstDocumentTypeSearch = [ {CODE: 'ALL', NAME: this.$t("select_all")} ,...listCommonCode[0]];
            this.lstDocumentStatusSearch = [ {CODE: 'ALL', NAME: this.$t("select_all")} ,...listCommonCode[2] ];
            this.lstEventStatus = listCommonCode[2];

            this.header = [
                //{ title: ("doc_type"), field: "DOC_TYPE", editable: false, type: "",  fixed: true },
                { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstEventStatus}, fixed: true, width:100, cellClassName: this.cellClassName },
                { title: ("sign_yn"), field: "SIGN_YN", editable: false, type: "boolean", fixed: true, cellClassName: this.cellClassName , visible: false  },
                { title: ("doc_no"), field: "DOC_NO", editable: false, type: "", width:100, fixed: true, cellClassName: this.cellClassName  },
                { title: ("doc_name"), field: "DOC_NAME", editable: false, type: "", width: 100, cellClassName: this.cellClassName  },
                { title: ("from_dt"), field: "FROM_DT", editable: false, type: "date", width:100, cellClassName: this.cellClassName  },
                { title: ("to_dt"), field: "TO_DT", editable: false, type: "date", width:100, cellClassName: this.cellClassName  },
                // { title: ("version"), field: "DOC_VERSION", editable: false, type: "", width:100, cellClassName: this.cellClassName  },
                { title: ("description"), field: "DESCRIPTION", editable: false, type: "", width:300, cellClassName: this.cellClassName  },
                { title: ("view_count"), field: "VIEW_COUNT", editable: false, type: "number", cellClassName: this.cellClassName  },
                

                { title: ("_"), field: "THR_DOC_COMMITMENT_M_PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "THR_DOC_COMMITMENT_D_PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "THR_DOC_COMMITMENT_SIGN_PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "AGREE_MSG", editable: false, type: "" , visible: false},
                { title: ("_"), field: "AGREE_MSG_VIE", editable: false, type: "" , visible: false},
            ];
        },

        cellClassName  (row, columnfield, value,rowdata) {
            if( rowdata.SIGN_YN=="Y" ||rowdata.SIGN_YN == true) {
                return "cell1090020Signed";
            }
            if(rowdata.VIEW_COUNT == 0) {
                return "cell1090020NotRead";
            }
        },

        async cellDblClick(data) {
            if(JSON.stringify(this.selectedVersion) != JSON.stringify(data.data) ) {
                this.selectedVersion = data.data;
                this.onPreviewVersion();
                
                this.selectedRow = data.rowindex;
            }
        },

        async onSearch(){
            this.dsoSearch.para = [this.user.THR_ABEMP_PK, this.selectedDocumentType, this.selectedDocNo, this.selectedDocumentStatus, this.selectedFromDate, this.selectedToDate];
            this.$refs.idGrid.onSearch(this.dsoSearch);
        },
        async onPreviewVersion(){
            this.urlPDF = null;
            this.isRendered = false;
            await this.wait(100);
            try{
                if( this.selectedVersion?.THR_DOC_COMMITMENT_D_PK != null ) {
                    this.dsoDocPreview.para = [this.selectedVersion.THR_DOC_COMMITMENT_D_PK];
                    this.showLoading = true;
                    const result = await this._dsoCall(this.dsoDocPreview, 'select', false);
                    if(result) {
                        let res = result[0];
                        let base64String = "data:application/pdf;base64," +this._arrayBufferToBase64(res.DATA.data);
                        let _blob = this._base64ToBlob(base64String);
                        let _url = window.URL.createObjectURL(_blob);

                        this.urlPDF = _url;
                    }
                } else {
                    this.showNotification("warning", this.$t("please_select_version_to_preview"));
                }
            }catch {
                this.showNotification("danger", this.$t("error_occurs"));
                this.showLoading = false;
            }
        },

        async pdfRendered(data){
            this.selectedSignDocument = this.selectedVersion.SIGN_YN ? 'Y' : 'N';

            this.isLastRow = false;
            this.pdfStorage = data.store.file;
            this.pdfPagesCount = data.pagesCount;
            this.isRendered = true;
            this.showLoading = false;

            //update view
            const res = await this.$axios.$get('/dso/getclientip');
            if(res) {
                let ip = res.data;
                let userAgent = window.navigator.userAgent;
                this.dsoCountView.para = [this.user.THR_ABEMP_PK, this.selectedVersion.THR_DOC_COMMITMENT_D_PK, ip, userAgent];

                const result = await this._dsoCall(this.dsoCountView, 'process', false);
                //await this.onSearch();
            }
            try {
                document.getElementById("openFile").style.display = "none";
                document.getElementById("viewBookmark").style.display = "none";
            } catch {}
            
        },

        async onSubmit(){
            if(this.selectedSignDocument != 'Y') {
                this.showNotification("warning", this.$t("please_check_i_agree_with_the_terms_of_the_agreement"));
            } else {
                const res = await this.$axios.$get('/dso/getclientip');
                if(res) {
                    let ip = res.data;
                    let userAgent = window.navigator.userAgent;
                    this.dsoDocSign.para = [this.user.THR_ABEMP_PK, this.selectedVersion.THR_DOC_COMMITMENT_D_PK, ip, userAgent];
                    const result = await this._dsoCall(this.dsoDocSign, 'process', false);

                    await this.onSearch();
                    setTimeout(() => {
                        let datas = this.$refs.idGrid.getData();
                        let doc = datas.find(q => q.THR_DOC_COMMITMENT_D_PK == this.selectedVersion.THR_DOC_COMMITMENT_D_PK);
                        if(doc) {
                            this.selectedVersion = {...doc};
                            this.selectedSignDocument = this.selectedVersion.SIGN_YN ? 'Y' : 'N';
                        }
                    }, 500);
                    
                }
            }
        },


    } 


  }
</script>
<style>

.cell1090020Signed {
    color: blue;
}

.cell1090020NotRead {
    font-weight: bold !important;
}

</style>