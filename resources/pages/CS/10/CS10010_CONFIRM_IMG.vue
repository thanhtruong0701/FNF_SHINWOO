<template>
  <v-dialog id="partnerloc-dialog" max-width="500" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("file_list") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">      
        <v-row no-gutters>
            <v-col sm="8" md="8" cols="12">
                <v-file-input                                            
                prepend-icon="mdi-paperclip"
                :accept="'image/png, image/jpeg, image/bmp'"
                :label="$t('attach_file')"
                @change="onFilePicked"  
                v-model="txtFile"
            ></v-file-input>
                 
            </v-col>   
         <v-col sm="4" md="4" cols="12" class="pt-5">
          <v-btn depressed small color="primary" @click="onCallUploadFile" :disabled="isDisable">{{$t('upload')}}</v-btn>                             
        </v-col>                
        </v-row> 

        <v-row no-gutters v-show=" true " >
          <v-col cols="12">
            <!-- Search Panel --> 
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">             
                <v-card outlined tile v-resize="onResize">
                  <v-img ref="img" :src="image"  width="500" heigth="500" aspect-ratio="1" class="blue lighten-5"></v-img>                            
                </v-card>
              </v-col>
            </v-row>           
          </v-col>
        </v-row>          
      </v-container>
    </v-card>
  </v-dialog>
  
</template>

<script>
import DeleteConfirm from '@/components/dialog/DeleteConfirmDialog';
import DxDataGrid, {
    DxSelection
} from 'devextreme-vue/data-grid';
import confirmDialog from "@/components/dialog/ConfirmDialog";


export default {
  name: "imagefile-dialog",
  // props: ["empSelectProbs", "multiSelectMode"],
  components: {
      DxDataGrid,
        DxSelection,
        confirmDialog
  },
  props: {
   
  },

  data: () => ({
    image: require('@/assets/images/no_image.png'),
    no_image:require('@/assets/images/no_image.png'),
    dialogIsShow: false,
    txtFile: [],
    txtFileName:"",
    masterPK:"",       
    isDisable:false,
    img_data: null

  }),
  

  created() {
   
  },

  mounted() {
  
  },

  

  computed: {      
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeight() {
      return this.windowHeight - 320
    },
  
  },

  watch: {
   
     dialogIsShow(val) {      
       if(!val)
       {
         this.txtFileName = null;
         this.txtFile = [];  
         this.masterPK = "";
         this.image =   require('@/assets/images/no_image.png');
       }    
       else{
         this.onLoad();
       }       
                
    },
    // masterPK(val)
    // {
     
    //   //this.masterPK = val
    // },
    // table_name(val)
    // {
    //     this.onSearch()
    // },

  },

  methods: {
   
   
    async onSearch() {
      if(this.procedure == "")
      {
        return;
      }
      const dso = {
        type: "grid",
        selpro: this.procedure_search,
        para: [                 
          this.table_name ? this.table_name:'',
          this.masterPK ? this.masterPK : ''
        ]
      }
      this.dataList = await this._dsoCall(dso, "select", false)    
      //  if(this.dataList.length > 0)
      //  {
      //  this.onImgList()
      //  }
     

    },


    returnUploadFile(datas) { 
      this.$emit("returnUploadFile", datas)
      this.dialogIsShow = false
    },

   async UploadFile()
    {           
      if(this.txtFileName){
        let params = [
                        0, //p_tes_file_pk
                        '', //table_name
                        '', //p_master_table
                        this.masterPK //p_master_table_pk
                    ];
        const fd = new FormData();
        fd.append('file', this.txtFileName);
        fd.append('proc', 'CW_UPD_CS10010_CONFIRM_IMG');
        fd.append('folder', "CS10010_02")
        fd.append('para', JSON.stringify(params));

        const res = await this.$axios({ method: 'post', url: '/dso/uploadfile2', data: fd });
        if(res.data.data) {
            this.showNotification("success", this.$t("process_success", "common"), "");
            // console.log(res.data.data);
            this.txtFileName = null;
            this.txtFile = [];              
        } else{
            this.showNotification("danger", this.$t("error_occurs", "common"), "");
        }
      }            
          
    },

    onCallUploadFile() {
      if(this.txtFile.length == 0 || (!this._hasValue(this.masterPK)))
      {
        return
      }     
      this.UploadFile();     
    },
   
    onFilePicked(file) {      
        if(file == "" || file == "undefined")
        {
          return
        }

        this.txtFileName = file ;
        const fr = new FileReader ();
    			fr.readAsDataURL(this.txtFileName);
    			fr.addEventListener('load', () => {
    				this.image = fr.result;    			
    			});     
    },
    async onLoad(){
      	if(this.masterPK > 0)
      	{
          
            try {            
              let arrayBuffer = this.img_data;
              var base64String = this._arrayBufferToBase64(arrayBuffer.data) ;
              this.image = "data:image/png;base64, "+base64String;
            } catch (e){
              
            }

        }      
    }            
  }
};
</script>
