<template>
  <v-container fluid class="px-0 pt-0">    
    <v-row align="center" justify="space-between" no-gutters  v-show="true" >
       <v-col md="4" class="pa-1 py-0">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
            
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdUser01"                   
                    sel_procedure="LG_SEL_CS91010_CODE_NOCACHE"
                    upd_procedure=""
                    select_mode="Single"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
                    @cellClick="onCellCickgrdUser01"

                    :filter_paras="['CS0032']"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'CODE',caption: this.$t('group_code'), allowEditing: false }, 
                      {dataField: 'NAME',caption: this.$t('group_name'), allowEditing: false }                                                        
                    ]"                        
                />               
              </v-col>
            </v-row>

            <v-divider class="my-2"></v-divider>
                       
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="6" class="px-2 py-1">               
                  <BaseInput :label="$t('User')" v-model="txtUserSearch01" @keyPressEnter="onSearch('grdEntry01')" />                                                 
              </v-col>            
              <v-col md="6" class="px-2 py-1" align="right">
                 <v-row justify="end" class="mr-1">          
                   <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdEntry01')"/>
                   <BaseButton icon_type="confirm" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onMSelect('grdEntry01')"/>    
                 </v-row>   
              </v-col>
            </v-row>

            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdEntry01"                   
                    sel_procedure="LG_SEL_CS91010_USER_NOCACHE"
                    upd_procedure=""                    
                    select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrdUser" 
                    @cellDblClick="onCellDblCickgrdEntry01"                         
                  
                    :filter_paras="[txtUserSearch01]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'USER_ID',caption: this.$t('user_id'), allowEditing: false }, 
                      {dataField: 'USER_NAME',caption: this.$t('user_name'), allowEditing: false },  
                      {dataField: 'DEPT_NAME',caption: this.$t('department'), allowEditing: false },  
                      {dataField: 'POSITION_NAME',caption: this.$t('position'), allowEditing: false },                                                        
                    ]"                        
                />               
              </v-col>
            </v-row>
            
          </v-card>
        </v-col>
        <v-col md="8" class="pa-1">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="3" class="px-2 py-1">
                <BaseInput :label="$t('group_code')" v-model="txtGroupCode01" readonly />
              </v-col>
              <v-col md="4" class="px-2 py-1">
                <BaseInput :label="$t('group_name')" v-model="txtGroupName01" readonly />
              </v-col>
              <v-col md="5" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete('grdMapp01')"/>
                  <BaseButton icon_type="undelete" :btn_text="$t('Un_delete')" :disabled="isProcessing" @onclick="onUnDelete('grdMapp01')"/> 
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveMap('grdMapp01')"/>                                                              
                </v-row> 
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdMapp01"                   
                    sel_procedure="LG_SEL_CS91010_MAP_NOCACHE"
                    upd_procedure="LG_UPD_CS91010_MAP"
                    select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrdMapp"  
                     @setDataSource="onAfterLoadGrid('grdMapp01')"                       
                    :filter_paras="[txtGroupCode01]"                   
                    :update_paras="[
                        'PK',
                        'TES_USER_PK',
                        'TRUC_GROUP',
                        'ACTIVE_YN'
                    ]"
                    :header="[                    
                      {dataField: 'USER_ID',caption: this.$t('user_id'), allowEditing: false }, 
                      {dataField: 'USER_NAME',caption: this.$t('user_name'), allowEditing: false },  
                      {dataField: 'DEPT_NAME',caption: this.$t('department'), allowEditing: false },  
                      {dataField: 'POSITION_NAME',caption: this.$t('position'), allowEditing: false },                                             
                      {dataField: 'ACTIVE_YN',caption: this.$t('active_yn'), allowEditing: true, dataType: 'checkbox' }, 
                    ]"                     
                />        
               
              </v-col>
            </v-row>
          </v-card>
        </v-col>
     
    </v-row>
  </v-container>  
</template> 

<script>

export default {
  layout: 'default',
  middleware: 'user',

  components: {},

  data: () => ({
    lstCompany: [],
    lstPartnerType: [],
    dsGrdUser: [],
    dsGrdWarehouse: [],
    dsGrdMapping: [],
    
    cboCompany: "",
    cboPartnerType: "",
    txtPartnerSearch: "",

    txtUserSearch01: "",
   

    chkAll: "N",

    txtUserPK: "",   
    PARTNER_SEARCH: "",
    txtGroupCode01: "",
    txtGroupName01: "",
   
    txtRefresh: 0
  }),

   mounted() {
    this.onResize();
  },

 created() {
    /*TODO: */    
    //this.getListCodes(); 
     this.$nextTick(() => {
          this.onSearch('grdUser01');
        });   
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.3 },
    heightGrdEntry() { return this.windowHeight * 0.3 },
    heightGrdMapp() { return this.windowHeight * 0.75 },
    heightLeft() { return this.windowHeight * 0.85  },    
  },

  watch: {
    
  },
  methods: {
    onCellCickgrdUser01(e) {      
      this.txtGroupCode01 = e.data.CODE;
      this.txtGroupName01 = e.data.NAME;
      this.onSearch('grdMapp01');
      this.onSearch('grdEntry01');
    },

    onCellDblCickgrdEntry01(e)
    {
      this.onMSelect('grdEntry01');
    },
    onAfterLoadGrid(pos)
    {    
      switch(pos)
      {
          case'grdMapp01':
            if (this.txtRefresh == 1)
            {
              this.txtRefresh = 0;
              this.$refs.grdEntry01.loadData() ;
            }              
          break;
         
      }
    },
    //============================================
    onSearch(pos)
    {
      switch(pos)
      {
          case'grdUser01':
              this.$refs.grdUser01.loadData() ;
          break;
          case'grdEntry01':
              this.$refs.grdEntry01.loadData() ;
          break; 
          case'grdMapp01':
              this.$refs.grdMapp01.loadData() ;
          break;   
        
      }
    },
    //============================================
    onMSelect(obj)
    {
        let selectRows = 0;
        if(obj=='grdEntry01')
        {
          if (this._hasValue(this.txtGroupCode01))
          {
              selectRows = this.$refs.grdEntry01.getSelectRowsData().length;
              if (selectRows == 0)
              {
                this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
                return;
              }   
              this.$refs.grdEntry01.getSelectRowsData().forEach(item => {
              let insertRow = {}; 
                insertRow.PK = "";             
              insertRow.USER_ID =  item.USER_ID;
              insertRow.USER_NAME =   item.USER_NAME;
              insertRow.DEPT_NAME =   item.DEPT_NAME;
              insertRow.POSITION_NAME =   item.POSITION_NAME;                         
              insertRow.TES_USER_PK = item.PK;  
              insertRow.TRUC_GROUP = this.txtGroupCode01 ;    
              insertRow.ACTIVE_YN = 'Y';    
              this.$refs.grdMapp01.addRowStruct(insertRow);              
            }); 
            this.$refs.grdEntry01.deleteRows3();
          }  
          else
          {
              this.showNotification("danger", this.$t("pls_select_user_first"), "");
          }
        }

   
    },
    //============================================
    
    onDelete(p_obj)
    {
        let selectRows = 0;
        if(p_obj=='grdMapp01')
        {        
              selectRows = this.$refs.grdMapp01.getSelectRowsData().length;
              if (selectRows == 0)
              {               
                return;
              }   
              this.$refs.grdMapp01.getSelectRowsData().forEach(item => {
                if (!this._hasValue(item.PK))
                {
                  let insertRow = {};                     
                  insertRow.PK = item.TES_USER_PK ;                 
                   nsertRow.USER_ID =  item.USER_ID;
                  insertRow.USER_NAME =   item.USER_NAME;
                  insertRow.DEPT_NAME =   item.DEPT_NAME;
                  insertRow.POSITION_NAME =   item.POSITION_NAME;                      
                  this.$refs.grdEntry01.addRowStruct(insertRow);  
                }                         
              }); 
              this.$refs.grdMapp01.deleteRows();        
        }
      
    },
    //==================================================
    onUnDelete(p_obj)
    {
        if(p_obj=='grdMapp01')
        {
            this.$refs.grdMapp01.unDeleteRows();
        }
      
    },
    //===============================================
    onSaveMap(p_obj)
    {
        if(p_obj=='grdMapp01')
        {
          this.txtRefresh = 1;
          this.$refs.grdMapp01.saveData();
        }
               
    },  
    //============================================
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010'],   this.user.TCO_COMPANY_PK  );
      this.lstPartnerType = lstCommoncode[0];
      
      this.lstPartnerType.unshift({ CODE: "", NAME: "All" });  
      
      this.onSearch('grdUser01');
    }

  }
}
</script>
