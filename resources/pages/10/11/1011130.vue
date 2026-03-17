<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize" >
        <v-row align="center" class="px-2">
            <hr-basic-filter ref="filter"
                :buttons="['search']"
                @onsearch="onSearch" 
                :reports="report" @onReport2="onReport"
                :isProcess="isProcessing"
                @orgchanged="orgchanged"
            ></hr-basic-filter>
        </v-row>

        <v-row class="px-4  py-1" >
            <!-- <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseSelect  :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('picture_exists')"   :lstData="pictureType" v-model="selectedPictureType" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseSelect  :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('picture_preview')"   :lstData="picturePreviewType" v-model="selectedPreview" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col> -->
            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('picture_exists')"   :lstData="pictureType" v-model="selectedPictureType" > </BaseSelect>
            </v-col>

            
            <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  outlined  :label="$t('join_from')"  class="px-0" v-model="selectedJoinFrom" start></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  outlined  :label="$t('join_to')" default class="px-0" v-model="selectedJoinTo" ></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('picture_preview')"   :lstData="picturePreviewType" v-model="selectedPreview" > </BaseSelect>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1">
                
            </v-col>
        </v-row>

        <v-row align="center" no-gutters class="pt-2" >
            <BaseGridView :headertype="1" ref='idGrid' :id="'idGrid'"
                :multiselect='true'
                :height="limitHeight - 45 "
                :header="header" 
                :customTables="customTables"
                :menu_cd="'1011130'"
                allow-save-custom
                :selectionmode="'checkbox'"  :autocheckbox="false"
                :rowsheight="50" 
                @cellClick="cellClick"
            ></BaseGridView>
        </v-row>



        <v-dialog v-model="img_dialog" max-width="600">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("view_image") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="img_dialog = false"  />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="center">
                        <img :src="img_dialog_url" height="400" />
                    </v-row>
                </v-container>
            </v-card>
        </v-dialog>


  </v-container>  
</template>






<script>


  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      'hr-basic-filter': HRBasicFilter,
    },

    data: () => ({
        selectedCompany:null,

        header:[],
        report:[],
        pictureType:[],
        picturePreviewType:[],
        lstOrg:[],
        wgList:[],
        sexList:[],
        lstPosType:[],
        customTables:["THR_EMPLOYEE", "TC_FSBINARY"],

        selectedPictureType:'Y',
        selectedPreview: 'N',
        selectedJoinFrom: null,
        selectedJoinTo: null,
        rowsheight:32,

        img_dialog: false,
        img_dialog_url: "",
    }),

  

    created() {
      this.createHeader();

        let jsfunction = require("./js/1011130.js");
        if(!!jsfunction) {
            Object.assign(this, jsfunction.default);
        }
    },

    watch:{
      selectedPreview: function(value){
          let headerPhoto = this.header.filter( q => q["field"] == 'PHOTO');
          headerPhoto.forEach(q => {
              q["visible"] = value == 'Y' ? true : false;
          });
          //this.rowsheight = value == 'Y' ? 80 : 32;

          this.$refs.idGrid.rebuildHeader();
          //this.$refs.filter.onSearch();
      },
    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 },
    },

   
    methods: {
        async prepareCommonData(){
            this.pictureType = [
                {CODE: 'ALL', NAME: this.$t('select_all')},
                {CODE: 'Y', NAME: this.$t('yes')},
                {CODE: 'N', NAME: this.$t('no')},
            ]

            this.picturePreviewType = [
                {CODE: 'Y', NAME: this.$t('yes')},
                {CODE: 'N', NAME: this.$t('no')},
            ]
            

            this.lstOrg = await this._getOrgByUser(this.user.PK);
            
        },

        async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany = org["TCO_COMPANY_PK"];


          this.wgList =  await this._getWorkGroup(this.selectedCompany);

            let parentCodes = [
                'HR0007', 'HR0008'
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            this.sexList = listCommonCode[0];
            this.sexList.push({  CODE:'', NAME: this.$t("other") })
            this.lstPosType = listCommonCode[1];
            

            this.report = await this._getReportList('1011130', '', this.selectedCompany);

            this.header= [
                { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width: 250},
                { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
                { title: ("id_num"         ) , field:"ID_NUM"           , editable: false  , type: ""},
                { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: "", width: 250},
                { title: ("sex"      ) , field:"SEX"        , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.sexList}},
                { title: ("join_dt"        ) , field:"JOIN_DT"          , editable: false  , type: "date",format: this.curLang.DATE_FORMAT },
                { title: ("person_id"      ) , field:"PERSON_ID"        , editable: false  , type: ""},
                { title: ("pos_type"       ) , field:"POS_TYPE"         , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstPosType}},

                { title: ("photo"      ) , field:"PHOTO"        , editable: false  , type: "imageBlob", visible: false},
            ];

          
          this.$refs.idGrid.Clear();
        }
      }, 

        async createHeader(){
            await this.prepareCommonData();

            
        },

        async onSearch(p_search) {
            let pa = p_search;
            pa.push(this.selectedPictureType);
            pa.push(this.selectedJoinFrom);
            pa.push(this.selectedJoinTo);
            pa.push(this.selectedPreview);
            

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1011130_grid_manage',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        async onReport(reportInfo, p_search){
            await this.print(this, reportInfo, p_search, this.selectedCompany);
        },

      cellClick(event) {
        if(event.column.datafield == "PHOTO") {
            let data = event.data;
            let img = data.PHOTO;
            let url = img ? this._getImageUrlFromBuffer(img) : "noImage";
            this.img_dialog_url = url;
            this.img_dialog = true;
        }
      }
    }
  }
</script>